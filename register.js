const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const accountType = document.getElementById("accountType").value;

    if (!name || !phone || !password  ||!confirmPassword ||!accountType) {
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

    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone, password, accountType })
        });
        const data = await res.json();

        if (res.status === 409) {
            alert("رقم الموبايل مسجل بالفعل، من فضلك سجّل الدخول");
            window.location.href = "login.html";
            return;
        }
        if (!res.ok) {
            alert(data.error);
            return;
        }

        alert("تم إنشاء حسابك بنجاح! يمكنك تسجيل الدخول الآن.");
        window.location.href = "login.html";
    } catch (e) {
        alert("مش قادر أوصل للسيرفر، اتأكد إنه شغال");
    }
});