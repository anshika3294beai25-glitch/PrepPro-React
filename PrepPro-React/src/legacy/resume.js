document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const P = window.PrepPro;

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const objective = document.getElementById("objective");
    const degree = document.getElementById("degree");
    const college = document.getElementById("college");
    const year = document.getElementById("year");
    const skills = document.getElementById("skills");
    const projects = document.getElementById("projects");

    const generateButton = document.getElementById("generateResume");
    const clearButton = document.getElementById("clearForm");
    const printButton = document.getElementById("printResume");

    const previewName = document.querySelector(".resume-name");
    const previewContact = document.querySelector(".resume-contact");
    const previewObjective = document.getElementById("previewObjective");
    const previewEducation = document.getElementById("previewEducation");
    const previewSkills = document.getElementById("previewSkills");
    const previewProjects = document.getElementById("previewProjects");

    const fields = [fullName, email, phone, objective, degree, college, year, skills, projects].filter(Boolean);

    let statusBox = document.getElementById("resumeStatus");
    if (!statusBox && clearButton && clearButton.parentElement) {
        statusBox = document.createElement("div");
        statusBox.id = "resumeStatus";
        statusBox.className = "pp-status-msg";
        statusBox.setAttribute("role", "status");
        clearButton.parentElement.appendChild(statusBox);
    }

    function showStatus(msg, type) {
        if (!statusBox) { return; }
        statusBox.textContent = msg;
        statusBox.className = "pp-status-msg show " + type;
    }

    function getFormData() {
        return {
            fullName: fullName ? fullName.value.trim() : "",
            email: email ? email.value.trim() : "",
            phone: phone ? phone.value.trim() : "",
            objective: objective ? objective.value.trim() : "",
            degree: degree ? degree.value.trim() : "",
            college: college ? college.value.trim() : "",
            year: year ? year.value.trim() : "",
            skills: skills ? skills.value.trim() : "",
            projects: projects ? projects.value.trim() : ""
        };
    }

    function updatePreview(data) {
        if (previewName) {
            previewName.textContent = data.fullName || "Your Name";
        }

        const contactParts = [data.email, data.phone].filter(Boolean);
        if (previewContact) {
            previewContact.textContent =
                contactParts.length > 0 ? contactParts.join(" | ") : "email@example.com | +91 XXXXX XXXXX";
        }

        if (previewObjective) {
            previewObjective.textContent = data.objective || "Your career objective will appear here.";
        }

        const eduMain = [data.degree, data.college].filter(Boolean).join(" — ");
        const eduFull = [eduMain, data.year].filter(Boolean).join(" | ");
        if (previewEducation) {
            previewEducation.textContent = eduFull || "Your education details will appear here.";
        }

        if (previewSkills) {
            previewSkills.textContent = data.skills || "Your skills will appear here.";
        }

        if (previewProjects) {
            previewProjects.textContent = data.projects || "Your project details will appear here.";
        }
    }

    function saveDraft(data) {
        if (P) {
            P.setJSON(P.KEYS.RESUME, data);
        }
    }

    // Restore saved draft if present
    if (P) {
        const saved = P.getJSON(P.KEYS.RESUME, null);
        if (saved && typeof saved === "object") {
            if (fullName && saved.fullName) { fullName.value = saved.fullName; }
            if (email && saved.email) { email.value = saved.email; }
            if (phone && saved.phone) { phone.value = saved.phone; }
            if (objective && saved.objective) { objective.value = saved.objective; }
            if (degree && saved.degree) { degree.value = saved.degree; }
            if (college && saved.college) { college.value = saved.college; }
            if (year && saved.year) { year.value = saved.year; }
            if (skills && saved.skills) { skills.value = saved.skills; }
            if (projects && saved.projects) { projects.value = saved.projects; }
            updatePreview(getFormData());
        }
    }

    // Live preview + auto-save on input
    fields.forEach(function (field) {
        field.addEventListener("input", function () {
            const data = getFormData();
            updatePreview(data);
            saveDraft(data);
        });
    });

    if (generateButton) {
        generateButton.addEventListener("click", function () {
            const data = getFormData();

            if (!data.fullName) {
                showStatus("Please enter your full name.", "error");
                if (fullName) { fullName.focus(); }
                return;
            }

            if (data.email && P && !P.isValidEmail(data.email)) {
                showStatus("Please enter a valid email address.", "error");
                if (email) { email.focus(); }
                return;
            }

            updatePreview(data);
            saveDraft(data);
            if (P) {
                P.logActivity("resume", "Updated Resume", "Saved resume draft for " + data.fullName);
            }

            const paper = document.getElementById("resumePaper");
            if (paper) {
                paper.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            showStatus("Resume preview updated and saved locally in this browser.", "success");
        });
    }

    if (clearButton) {
        clearButton.addEventListener("click", function () {
            fields.forEach(function (field) {
                field.value = "";
            });
            if (P) {
                P.removeKey(P.KEYS.RESUME);
            }
            updatePreview(getFormData());
            showStatus("Form cleared and local draft removed.", "info");
        });
    }

    if (printButton) {
        printButton.addEventListener("click", function () {
            window.print();
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") {
                return;
            }
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
