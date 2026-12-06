document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const logoutButton = document.getElementById("confirmLogout");
    const logoutMessage = document.getElementById("logoutMessage");

    if (!logoutButton || !logoutMessage) {
        return;
    }

    const session = window.PrepPro.getSession();
    if (!session) {
        logoutMessage.textContent = "You are not currently logged in.";
        logoutMessage.style.color = "#64748b";
    }

    logoutButton.addEventListener("click", function () {
        window.PrepPro.logoutDemoUser();

        logoutMessage.textContent = "You have been logged out of your demo session.";
        logoutMessage.style.color = "#16a34a";

        logoutButton.disabled = true;
        logoutButton.style.opacity = "0.7";

        setTimeout(function () {
            window.location.href = "index.html";
        }, 1200);
    });
});
