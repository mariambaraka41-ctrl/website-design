const playerName = document.getElementById("playerName");
const logoutBtn = document.getElementById("logoutBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const token = localStorage.getItem("token");

function logout() {
    ["token", "playerName", "isLoggedIn", "accountType"].forEach(function (k) {
        localStorage.removeItem(k);
    });
    window.location.href = "login.html";
}

if (!token) {
    window.location.href = "login.html";
}

const savedName = localStorage.getItem("playerName");
if (savedName) playerName.textContent = savedName;

fetch("/api/home", { headers: { Authorization: "Bearer " + token } })
    .then(function (res) {
        if (res.status === 401) { logout(); return null; }
        return res.json();
    })
    .then(function (data) {
        if (data) playerName.textContent = data.player.name;
    })
    .catch(function () {});

logoutBtn.addEventListener("click", logout);

searchBtn.addEventListener("click", function () {
    const searchValue = searchInput.value.trim();
    if (searchValue === "") {
        alert("اكتب اسم الملعب أولاً");
        return;
    }
    window.location.href = "pitches.html?search=" + encodeURIComponent(searchValue);
});