
const playerName = document.getElementById("playerName");

const logoutBtn = document.getElementById("logoutBtn");

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

// عرض اسم اللاعب
const savedName = localStorage.getItem("playerName");

if (savedName) {
    playerName.textContent = savedName;
}

// تسجيل الخروج
logoutBtn.addEventListener("click", function() {

    localStorage.removeItem("playerName");
    localStorage.removeItem("isLoggedIn");

    window.location.href = "login.html";

});
// البحث عن الملاعب
searchBtn.addEventListener("click", function() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        alert("اكتب اسم الملعب أولاً");
        return;
    }

    window.location.href =
        "pitches.html?search=" + encodeURIComponent(searchValue);

});
