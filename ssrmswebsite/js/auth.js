// ==========================================
// SMART STUDENT RESULT MANAGEMENT SYSTEM (SSRMS)
// Authentication Handler (Login + Logout)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // LOGIN HANDLING
    // =========================
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();
            const role = document.getElementById("role").value;

            // Demo Users
            const users = {
                admin: { username: "admin", password: "admin123" },
                teacher: { username: "teacher", password: "teacher123" },
                student: { username: "student", password: "student123" }
            };

            // Validate role selection
            if (!users[role]) {
                alert("Please select a valid role.");
                return;
            }

            // Validate credentials
            if (username === users[role].username && password === users[role].password) {

                // Store user session in localStorage
                localStorage.setItem("currentUser", JSON.stringify({
                    username,
                    role
                }));

                // Redirect to dashboard
                window.location.href = "dashboard.html";

            } else {
                alert("Incorrect username or password. Try again!");
            }
        });
    }

    // =========================
    // LOGOUT HANDLING
    // =========================
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (e) {
            e.preventDefault();

            // Clear logged-in user
            localStorage.removeItem("currentUser");

            // Redirect to login page
            window.location.href = "login.html";
        });
    }
});
