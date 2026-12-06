const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    if (!phone || !password) {
        alert("من فضلك املأ جميع البيانات");
        return;
    }
    if (!/^01[0125][0-9]{8}$/.test(phone)) {
        alert("رقم الموبايل غير صحيح");
        return;
    }
    if (password.length < 8) {
        alert("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
        return;
    }

    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone: phone, password: password })
        });
        const data = await res.json();

        if (!res.ok) {
            alert(data.error);
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("playerName", data.user.name);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("accountType", data.user.accountType);

        alert("أهلاً بيك يا " + data.user.name);
        window.location.href = "home.html";
    } catch (e) {
        alert("مش قادر أوصل للسيرفر، اتأكد إنه شغال");
    }
});