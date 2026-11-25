
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const accountType = document.getElementById("accountType").value;

    if (!name || !phone || !password || !confirmPassword || !accountType) {
        alert("من فضلك املأ جميع البيانات");
        return;
    }

    if (!/^01[0125][0-9]{8}$/.test(phone)) {
        alert("من فضلك أدخل رقم موبايل مصري صحيح");
        return;
    }

    if (password.length < 8) {
        alert("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
        return;
    }

    if (password !== confirmPassword) {
        alert("كلمتا المرور غير متطابقتين");
        return;
    }

    // استرجاع الحسابات المسجلة
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // التأكد إن رقم الموبايل مش مسجل قبل كده
    const existingUser = users.find(user => user.phone === phone);

    if (existingUser) {
        alert("رقم الموبايل مسجل بالفعل، من فضلك سجّل الدخول");
        window.location.href = "login.html";
        return;
    }

    // إنشاء حساب جديد
    const newUser = {
        name: name,
        phone: phone,
        password: password,
        accountType: accountType
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("تم إنشاء حسابك بنجاح! يمكنك تسجيل الدخول الآن.");

    window.location.href = "login.html";
});
