const API_URL = 'https://library-api-lime.vercel.app/api/';

// 🔐 inject token ke semua request
$.ajaxSetup({
    beforeSend: function (xhr) {
        const token = localStorage.getItem('accessToken');

        if (token) {
            xhr.setRequestHeader('Authorization', 'Bearer ' + token);
        }
    }
});

// 🔐 WAJIB LOGIN (untuk dashboard, admin, member, dll)
function requireAuth() {
    const token = localStorage.getItem('accessToken');

    if (!token) {
        alert("Anda harus login terlebih dahulu!");
        window.location.href = "login.html";
    }
}

// 🔁 CEK SUDAH LOGIN (untuk login & register)
function redirectIfLoggedIn() {
    const token = localStorage.getItem('accessToken');

    if (token) {
        window.location.href = "dashboard.html";
    }
}