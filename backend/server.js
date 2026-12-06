const express = require("express");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {DatabaseSync} = require("node:sqlite");

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "change-this-secret";

// -——— Database -———
const db = new DatabaseSync(path.join(__dirname, "ella3eb.db"));
db.exec(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    account_type TEXT DEFAULT 'player',
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS pitches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT,
    price_per_hour INTEGER,
    image TEXT
);
CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    pitch_id INTEGER NOT NULL REFERENCES pitches(id),
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);

// بيانات تجريبية للملاعب (تتضاف مرة واحدة بس)
if (db.prepare("SELECT COUNT(*) c FROM pitches").get().c === 0) {
    const ins = db.prepare("INSERT INTO pitches (name, location, price_per_hour, image) VALUES (?,?,?,?)");
    [
    ["ملعب النجوم","الحديثه", 300, ""],
    ["ملعب الأهلي الصغير", "لمتطوره", 250,""],
    ["ملعب الشباب"," السنتر", 200, ""],
    ].forEach((p) => ins.run(...p));
}
// -——— App -———
const app = express();
app.use(cors());
app.use(express.json());

const signToken = (u) =>
    jwt.sign({ id: u.id, name: u.name, accountType: u.accountType || u.account_type }, JWT_SECRET, { expiresIn: "7d" });

function auth(req, res, next) {
    const h = req.headers.authorization || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : null;
    if (!token) return res.status(401).json({ error:"غير مسجل دخول" });
    try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
    } catch {
    res.status(401).json({ error: "الجلسة انتهت، سجل دخول تاني" });
    }
}

// -——— Auth -———
const PHONE_RE = /^01[0125][0-9]{8}$/;

app.post("/api/auth/register", (req, res) => {
    const { name, phone, password, accountType } = req.body || {};
    if (!name || !phone || !password)
    return res.status(400).json({ error:"من فضلك املأ جميع البيانات" });
    if (!PHONE_RE.test(phone))
    return res.status(400).json({ error: "رقم الموبايل غير صحيح"});
    if (password.length < 8)
    return res.status(400).json({ error:"يجب ان تكون كلمه المرور علي الاقل 8 احرف"});
    try {
    const type = accountType || "player";
    const hash = bcrypt.hashSync(password, 10);
    const r = db
        .prepare("INSERT INTO users (name, phone, account_type, password_hash) VALUES (?,?,?,?)")
        .run(name.trim(), phone, type, hash);
    const user = { id: r.lastInsertRowid, name: name.trim(), accountType: type };
    res.status(201).json({ token: signToken(user), user });
    } catch (e) {
    if (String(e.message).includes("UNIQUE"))
        return res.status(409).json({error:"رقم الموبايل متسجل قبل كده"});
    res.status(500).json({ error:" خطأ في السيرفر"});
    }
});

app.post("/api/auth/login", (req, res) => {
    const { phone, password } = req.body || {};
    const u = db.prepare("SELECT * FROM users WHERE phone = ?").get(String(phone || ""));
    if (!u || !bcrypt.compareSync(String(password  ||""), u.password_hash))
    return res.status(401).json({ error: "رقم الموبايل أو كلمة المرور غير صحيحة، أو ليس لديك حساب" });
    res.json({
    token: signToken(u),
    user: { id: u.id, name: u.name, accountType: u.account_type },
    });
});

// تسجيل الخروج: الـ token بيتمسح من المتصفح
app.post("/api/auth/logout", auth, (req, res) => res.json({ ok: true }));

// -——— الصفحة الرئيسية -———
app.get("/api/home", auth, (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = db
    .prepare(
        `SELECT b.id, b.date, b.start_time, p.name AS pitch_name
        FROM bookings b JOIN pitches p ON p.id = b.pitch_id
        WHERE b.user_id = ? AND b.date >= ?
        ORDER BY b.date, b.start_time LIMIT 3`
    )
    .all(req.user.id, today);
  const featured = db.prepare("SELECT * FROM pitches LIMIT 3").all();
    res.json({
    player: { name: req.user.name, accountType: req.user.accountType },
    upcomingMatches: upcoming,
    featuredPitches: featured,
    });
});

// البحث عن ملعب
app.get("/api/pitches", (req, res) => {
    const q = `%${(req.query.search || "").trim()}%`;
    res.json(
    db.prepare("SELECT * FROM pitches WHERE name LIKE ? OR location LIKE ?").all(q, q)
    );
});

// ماتشاتي
app.get("/api/matches", auth, (req, res) => {
    res.json(
    db
        .prepare(
        `SELECT b.id, b.date, b.start_time, p.name AS pitch_name, p.location
            FROM bookings b JOIN pitches p ON p.id = b.pitch_id
            WHERE b.user_id = ? ORDER BY b.date DESC, b.start_time`
        )
        .all(req.user.id)
    );
});

// تقديم ملفات الموقع من الفولدر الأساسي
app.use(express.static(path.join(__dirname, "..")));

app.listen(PORT, () => console.log(`Ella3eb running on http://localhost:${PORT}/home.html`));