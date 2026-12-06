document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const P = window.PrepPro;
    const session = P.getSession();

    /* =========================================
       USER PROFILE & GREETING
    ========================================= */
    const userNameEl = document.getElementById("dashboardUserName");
    const profileNameEl = document.getElementById("profileName");
    const profileDetailsEl = document.getElementById("profileDetails");

    if (session) {
        if (userNameEl) {
            userNameEl.textContent = (session.name || "Student") + "!";
        }
        if (profileNameEl) {
            profileNameEl.textContent = session.name || "Student";
        }
        if (profileDetailsEl) {
            const parts = [session.branch, session.year ? "Year " + session.year : "", session.college]
                .filter(Boolean);
            profileDetailsEl.textContent = parts.length > 0 ? parts.join(" • ") : session.email;
        }
    }

    /* =========================================
       COMPUTE REAL PROGRESS FROM LOCALSTORAGE
    ========================================= */
    const codingList = P.getJSON(P.KEYS.CODING, []);
    const codingCount = Array.isArray(codingList) ? codingList.length : 0;

    const mockHistory = P.getJSON(P.KEYS.MOCK_HISTORY, []);
    const mockList = Array.isArray(mockHistory) ? mockHistory : [];
    const mockCount = mockList.length;

    const aptData = P.getJSON(P.KEYS.APTITUDE, {});
    const completedSubjects = aptData && typeof aptData.completedSubjects === "object" && aptData.completedSubjects !== null
        ? Object.keys(aptData.completedSubjects)
        : [];
    const aptCount = completedSubjects.length;

    const resumeDraft = P.getJSON(P.KEYS.RESUME, null);
    let resumePct = 0;
    if (resumeDraft && typeof resumeDraft === "object") {
        const fields = ["fullName", "email", "phone", "objective", "degree", "college", "year", "skills", "projects"];
        const filled = fields.filter(function (f) {
            return typeof resumeDraft[f] === "string" && resumeDraft[f].trim().length > 0;
        }).length;
        resumePct = Math.round((filled / fields.length) * 100);
    }

    // Calculate average accuracy across completed mock tests & aptitude quizzes
    const accuracies = [];
    mockList.forEach(function (item) {
        if (typeof item.accuracy === "number") {
            accuracies.push(item.accuracy);
        }
    });
    completedSubjects.forEach(function (subj) {
        const entry = aptData.completedSubjects[subj];
        if (entry && typeof entry.accuracy === "number") {
            accuracies.push(entry.accuracy);
        }
    });
    const avgAccuracy = accuracies.length > 0
        ? Math.round(accuracies.reduce(function (a, b) { return a + b; }, 0) / accuracies.length)
        : 0;

    const codingPct = Math.min(100, Math.round((codingCount / 20) * 100));
    const aptPct = Math.min(100, Math.round((aptCount / 15) * 100));
    const mockPct = Math.min(100, Math.round((mockCount / 6) * 100));
    const overallPct = Math.round((codingPct + aptPct + mockPct + resumePct) / 4);

    // Update top stats
    const statCoding = document.getElementById("statCoding");
    const statTests = document.getElementById("statTests");
    const statAptitude = document.getElementById("statAptitude");
    const statAccuracy = document.getElementById("statAccuracy");

    if (statCoding) { statCoding.textContent = String(codingCount); }
    if (statTests) { statTests.textContent = String(mockCount); }
    if (statAptitude) { statAptitude.textContent = String(aptCount); }
    if (statAccuracy) { statAccuracy.textContent = avgAccuracy + "%"; }

    // Update hero journey
    const journeyFill = document.getElementById("dashboardJourneyFill");
    const journeyText = document.getElementById("dashboardJourneyText");
    if (journeyFill) { journeyFill.style.width = overallPct + "%"; }
    if (journeyText) { journeyText.textContent = overallPct + "% Completed"; }

    // Update progress bars
    function setProgress(textId, fillId, pct) {
        const txt = document.getElementById(textId);
        const fill = document.getElementById(fillId);
        if (txt) { txt.textContent = pct + "%"; }
        if (fill) {
            fill.setAttribute("data-progress", String(pct));
            fill.style.width = pct + "%";
        }
    }

    setProgress("codingProgressText", "codingProgressFill", codingPct);
    setProgress("aptitudeProgressText", "aptitudeProgressFill", aptPct);
    setProgress("mockProgressText", "mockProgressFill", mockPct);
    setProgress("resumeProgressText", "resumeProgressFill", resumePct);

    /* =========================================
       RECENT ACTIVITY FEED
    ========================================= */
    const activityContainer = document.getElementById("recentActivityList");
    if (activityContainer) {
        const activities = P.getJSON(P.KEYS.ACTIVITY, []);
        if (!Array.isArray(activities) || activities.length === 0) {
            const emptyDiv = document.createElement("div");
            emptyDiv.className = "pp-empty-state";
            emptyDiv.textContent =
                "No recent activity recorded yet. Complete an aptitude quiz, mock test, coding challenge, or update your resume to see your progress here.";
            activityContainer.appendChild(emptyDiv);
        } else {
            const list = document.createElement("ul");
            list.style.listStyle = "none";
            list.style.display = "flex";
            list.style.flexDirection = "column";
            list.style.gap = "10px";

            activities.slice(0, 6).forEach(function (act) {
                const li = document.createElement("li");
                li.style.padding = "10px 12px";
                li.style.borderRadius = "8px";
                li.style.background = "#f8fafc";
                li.style.border = "1px solid #e2e8f0";
                li.style.display = "flex";
                li.style.justifyContent = "space-between";
                li.style.alignItems = "center";
                li.style.gap = "12px";

                const left = document.createElement("div");
                const title = document.createElement("strong");
                title.textContent = act.title || "Activity";
                title.style.display = "block";
                title.style.fontSize = "14px";

                const detail = document.createElement("span");
                detail.textContent = act.detail || "";
                detail.style.fontSize = "12px";
                detail.style.color = "#64748b";

                left.appendChild(title);
                left.appendChild(detail);

                const time = document.createElement("span");
                time.style.fontSize = "12px";
                time.style.color = "#64748b";
                time.style.whiteSpace = "nowrap";
                try {
                    time.textContent = new Date(act.timestamp).toLocaleDateString();
                } catch (e) {
                    time.textContent = "";
                }

                li.appendChild(left);
                li.appendChild(time);
                list.appendChild(li);
            });

            activityContainer.appendChild(list);
        }
    }
});
