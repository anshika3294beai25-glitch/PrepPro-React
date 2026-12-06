document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* ================= CONTACT FORM ================= */
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {
        const demoNote = document.createElement("p");
        demoNote.className = "pp-demo-notice";
        demoNote.textContent =
            "Demo mode: Form validation runs locally in your browser; messages are not transmitted to a backend server.";
        contactForm.appendChild(demoNote);

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = (document.getElementById("name")?.value || "").trim();
            const email = (document.getElementById("email")?.value || "").trim();
            const subject = (document.getElementById("subject")?.value || "").trim();
            const message = (document.getElementById("message")?.value || "").trim();

            if (!name || !email || !subject || !message) {
                formMessage.textContent = "Please fill in all the fields.";
                formMessage.style.color = "#dc2626";
                return;
            }

            if (!window.PrepPro.isValidEmail(email)) {
                formMessage.textContent = "Please enter a valid email address.";
                formMessage.style.color = "#dc2626";
                return;
            }

            formMessage.textContent =
                "Validation passed! Note: This is a frontend-only demo, so your message was not transmitted to a server.";
            formMessage.style.color = "#2563eb";

            contactForm.reset();
        });
    }

    /* ================= FAQ ================= */
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {
        question.addEventListener("click", function () {
            const faqItem = question.parentElement;
            const answer = faqItem ? faqItem.querySelector(".faq-answer") : null;
            if (!faqItem || !answer) {
                return;
            }

            document.querySelectorAll(".faq-item").forEach(function (item) {
                if (item !== faqItem) {
                    item.classList.remove("active");
                    const otherBtn = item.querySelector(".faq-question");
                    const otherAns = item.querySelector(".faq-answer");
                    if (otherBtn) { otherBtn.setAttribute("aria-expanded", "false"); }
                    if (otherAns) { otherAns.style.maxHeight = null; }
                }
            });

            faqItem.classList.toggle("active");
            const isOpen = faqItem.classList.contains("active");
            question.setAttribute("aria-expanded", isOpen ? "true" : "false");
            answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : null;
        });
    });
});
