document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const signupForm = document.getElementById("signupForm");
    const successMessage = document.getElementById("successMessage");

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", function () {
            const isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";
            if (confirmPasswordInput) {
                confirmPasswordInput.type = isHidden ? "text" : "password";
            }
            const icon = togglePassword.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-eye", !isHidden);
                icon.classList.toggle("fa-eye-slash", isHidden);
            }
            togglePassword.setAttribute(
                "aria-label",
                isHidden ? "Hide password" : "Show password"
            );
        });
    }

    if (!signupForm) {
        return;
    }

    // Create inline error/demo notice container if not already present
    let statusBox = document.getElementById("signupStatus");
    if (!statusBox) {
        statusBox = document.createElement("div");
        statusBox.id = "signupStatus";
        statusBox.className = "pp-status-msg";
        statusBox.setAttribute("role", "alert");
        signupForm.insertBefore(statusBox, successMessage || null);
    }

    const demoNote = document.createElement("p");
    demoNote.className = "pp-demo-notice";
    demoNote.textContent =
        "Demo mode: Accounts are stored locally in this browser's localStorage for college project demonstration only.";
    signupForm.appendChild(demoNote);

    function showStatus(msg, type) {
        statusBox.textContent = msg;
        statusBox.className = "pp-status-msg show " + type;
    }

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        statusBox.className = "pp-status-msg";
        if (successMessage) {
            successMessage.style.display = "none";
        }

        const name = (document.getElementById("name")?.value || "").trim();
        const email = (document.getElementById("email")?.value || "").trim();
        const college = (document.getElementById("college")?.value || "").trim();
        const year = document.getElementById("year")?.value || "";
        const branch = (document.getElementById("branch")?.value || "").trim();
        const passwordValue = passwordInput ? passwordInput.value : "";
        const confirmValue = confirmPasswordInput ? confirmPasswordInput.value : "";
        const terms = Boolean(document.getElementById("terms")?.checked);

        if (!name || !email || !college || !year || !branch || !passwordValue || !confirmValue) {
            showStatus("Please complete all required fields.", "error");
            return;
        }

        if (!window.PrepPro.isValidEmail(email)) {
            showStatus("Please enter a valid email address.", "error");
            return;
        }

        if (passwordValue.length < 6) {
            showStatus("Password must contain at least 6 characters.", "error");
            return;
        }

        if (passwordValue !== confirmValue) {
            showStatus("Passwords do not match. Please re-enter.", "error");
            return;
        }

        if (!terms) {
            showStatus("Please accept the Terms & Conditions to continue.", "error");
            return;
        }

        const result = window.PrepPro.registerDemoUser({
            name: name,
            email: email,
            college: college,
            year: year,
            branch: branch,
            password: passwordValue
        });

        if (!result.ok) {
            showStatus(result.error, "error");
            return;
        }

        if (successMessage) {
            successMessage.style.display = "block";
        }
        showStatus("Demo account created! Redirecting to dashboard...", "success");
        signupForm.reset();

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1200);
    });
});
