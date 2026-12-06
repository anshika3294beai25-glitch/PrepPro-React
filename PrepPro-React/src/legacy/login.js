document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const password = document.getElementById("password");
    const passwordToggle = document.getElementById("passwordToggle");

    if (password && passwordToggle) {
        passwordToggle.addEventListener("click", function () {
            const isHidden = password.type === "password";
            password.type = isHidden ? "text" : "password";
            const icon = passwordToggle.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-eye", !isHidden);
                icon.classList.toggle("fa-eye-slash", isHidden);
            }
            passwordToggle.setAttribute(
                "aria-label",
                isHidden ? "Hide password" : "Show password"
            );
        });
    }

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    if (loginForm && loginMessage) {
        const demoNote = document.createElement("p");
        demoNote.className = "pp-demo-notice";
        demoNote.textContent =
            "Demo mode: Credentials are verified locally against accounts registered in this browser (not secure for production).";
        loginForm.appendChild(demoNote);

        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = (document.getElementById("email")?.value || "").trim();
            const passwordValue = password ? password.value : "";

            loginMessage.className = "login-message";

            if (!email || !passwordValue) {
                loginMessage.textContent = "Please enter your email and password.";
                loginMessage.classList.add("error");
                return;
            }

            if (!window.PrepPro.isValidEmail(email)) {
                loginMessage.textContent = "Please enter a valid email address.";
                loginMessage.classList.add("error");
                return;
            }

            if (passwordValue.length < 6) {
                loginMessage.textContent = "Password must contain at least 6 characters.";
                loginMessage.classList.add("error");
                return;
            }

            const result = window.PrepPro.loginDemoUser(email, passwordValue);
            if (!result.ok) {
                loginMessage.textContent = result.error;
                loginMessage.classList.add("error");
                return;
            }

            loginMessage.textContent = "Demo login successful! Redirecting to dashboard...";
            loginMessage.classList.add("success");

            setTimeout(function () {
                window.location.href = "dashboard.html";
            }, 1000);
        });
    }

    const forgotPassword = document.getElementById("forgotPassword");
    if (forgotPassword && loginMessage) {
        forgotPassword.addEventListener("click", function (event) {
            event.preventDefault();
            const emailInput = document.getElementById("email");
            const email = (emailInput?.value || "").trim();

            loginMessage.className = "login-message";

            if (!email) {
                loginMessage.textContent = "Please enter your email address first.";
                loginMessage.classList.add("error");
                if (emailInput) {
                    emailInput.focus();
                }
                return;
            }

            loginMessage.textContent =
                "Demo notice: Password reset emails are not sent in this frontend-only demonstration. You can register a new demo account on the Sign Up page.";
            loginMessage.classList.add("success");
        });
    }
});
