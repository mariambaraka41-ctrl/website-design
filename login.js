
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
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

    // جلب الحسابات المسجلة
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // البحث عن الحساب
    const user = users.find(function(user) {
        return user.phone === phone && user.password === password;
    });

    if (!user) {
        alert("رقم الموبايل أو كلمة المرور غير صحيحة، أو ليس لديك حساب");
        return;
    }

    // حفظ بيانات المستخدم الذي سجل الدخول
    localStorage.setItem("playerName", user.name);
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("accountType", user.accountType);

    alert("أهلاً بيك يا " + user.name);

    window.location.href = "home.html";
});
