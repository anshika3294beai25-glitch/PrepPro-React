/* =========================================
   PREPPRO - SHARED UTILITIES & DEMO AUTH
   Note: Frontend-only college demonstration.
   localStorage is not secure for production auth.
========================================= */
(function (window, document) {
    "use strict";

    const KEYS = {
        ACCOUNTS: "preppro_accounts",
        SESSION: "preppro_session",
        ACTIVITY: "preppro_activity",
        APTITUDE: "preppro_aptitude_progress",
        MOCK_HISTORY: "preppro_mock_history",
        CODING: "preppro_coding_solved",
        RESUME: "preppro_resume_draft",
        THEME: "preppro_theme"
    };

    const LEGACY_AUTH_KEYS = [
        "prepProLoggedIn",
        "prepProUserEmail",
        "prepProUser",
        "loggedIn",
        "currentUser",
        "userEmail"
    ];

    function getJSON(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            if (!raw) {
                return fallback;
            }
            const parsed = JSON.parse(raw);
            return parsed === null || parsed === undefined ? fallback : parsed;
        } catch (err) {
            return fallback;
        }
    }

    function setJSON(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (err) {
            return false;
        }
    }

    function removeKey(key) {
        try {
            window.localStorage.removeItem(key);
        } catch (err) {
            /* ignore storage errors */
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
    }

    function getAccounts() {
        const list = getJSON(KEYS.ACCOUNTS, []);
        return Array.isArray(list) ? list : [];
    }

    function getSession() {
        const session = getJSON(KEYS.SESSION, null);
        if (!session || typeof session !== "object" || session.loggedIn !== true || !session.email) {
            return null;
        }
        return session;
    }

    function registerDemoUser(user) {
        const emailLower = String(user.email || "").trim().toLowerCase();
        if (!isValidEmail(emailLower)) {
            return { ok: false, error: "Please enter a valid email address." };
        }
        const accounts = getAccounts();
        const exists = accounts.some(function (acc) {
            return acc && typeof acc.email === "string" && acc.email.toLowerCase() === emailLower;
        });
        if (exists) {
            return {
                ok: false,
                error: "An account with this email already exists in this browser. Please log in instead."
            };
        }

        const newAccount = {
            name: String(user.name || "").trim(),
            email: emailLower,
            college: String(user.college || "").trim(),
            year: String(user.year || "").trim(),
            branch: String(user.branch || "").trim(),
            password: String(user.password || ""),
            createdAt: new Date().toISOString()
        };

        accounts.push(newAccount);
        if (!setJSON(KEYS.ACCOUNTS, accounts)) {
            return {
                ok: false,
                error: "Your browser could not save this demo account. Please enable site storage and try again."
            };
        }

        const session = {
            loggedIn: true,
            name: newAccount.name,
            email: newAccount.email,
            college: newAccount.college,
            year: newAccount.year,
            branch: newAccount.branch,
            loginAt: new Date().toISOString()
        };
        if (!setJSON(KEYS.SESSION, session)) {
            return {
                ok: false,
                error: "Your account was saved, but the browser could not start a session. Please try logging in."
            };
        }
        logActivity("account", "Account Created", "Registered demo student profile");

        return { ok: true, user: session };
    }

    function loginDemoUser(email, password) {
        const emailLower = String(email || "").trim().toLowerCase();
        const accounts = getAccounts();
        const match = accounts.find(function (acc) {
            return acc && typeof acc.email === "string" && acc.email.toLowerCase() === emailLower;
        });

        if (!match) {
            return {
                ok: false,
                error: "No demo account found for this email. Please sign up first."
            };
        }

        if (match.password !== String(password || "")) {
            return {
                ok: false,
                error: "Incorrect password. Please check your credentials and try again."
            };
        }

        const session = {
            loggedIn: true,
            name: match.name,
            email: match.email,
            college: match.college,
            year: match.year,
            branch: match.branch,
            loginAt: new Date().toISOString()
        };
        if (!setJSON(KEYS.SESSION, session)) {
            return {
                ok: false,
                error: "Your browser could not save the login session. Please enable site storage and try again."
            };
        }
        logActivity("account", "Logged In", "Started a study session");

        return { ok: true, user: session };
    }

    function logoutDemoUser() {
        removeKey(KEYS.SESSION);
        LEGACY_AUTH_KEYS.forEach(removeKey);
    }

    function logActivity(type, title, detail) {
        const list = getJSON(KEYS.ACTIVITY, []);
        const safeList = Array.isArray(list) ? list : [];
        safeList.unshift({
            type: String(type || "general"),
            title: String(title || "Activity"),
            detail: String(detail || ""),
            timestamp: new Date().toISOString()
        });
        if (safeList.length > 20) {
            safeList.length = 20;
        }
        setJSON(KEYS.ACTIVITY, safeList);
    }

    function updateNavbarAuth() {
        const session = getSession();
        const navButtons = document.querySelector(".nav-buttons");

        if (navButtons) {
            const loginLink = navButtons.querySelector(".login-btn");
            const signupLink = navButtons.querySelector(".signup-btn");

            if (session) {
                if (loginLink) {
                    loginLink.href = "dashboard.html";
                    loginLink.textContent = session.name ? session.name.split(" ")[0] : "Dashboard";
                    loginLink.title = "Signed in as " + session.email + " (Demo)";
                }
                if (signupLink) {
                    signupLink.href = "logout.html";
                    signupLink.textContent = "Logout";
                }
            }
        }
    }

    function setupMobileMenu() {
        // These pages already own their mobile-menu interaction in their page script.
        // Binding a second toggle here makes the menu open and close in the same click.
        const page = window.location.pathname.split("/").pop() || "index.html";
        const pageManagedMenus = [
            "about.html", "aptitude.html", "career.html", "coding.html",
            "interview.html", "mock-tests.html", "resources.html"
        ];
        if (pageManagedMenus.includes(page)) {
            return;
        }

        const toggleBtn = document.getElementById("menuToggle") || document.getElementById("menuBtn");
        const nav =
            document.getElementById("navLinks") ||
            document.getElementById("mainNav") ||
            document.querySelector(".nav-links") ||
            document.querySelector(".main-nav");

        if (!toggleBtn || !nav) {
            return;
        }

        function setExpanded(isOpen) {
            toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            const icon = toggleBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        }

        toggleBtn.addEventListener("click", function () {
            const usesMobileOpen = nav.classList.contains("main-nav") && toggleBtn.id === "menuBtn";
            const openClass = usesMobileOpen ? "mobile-open" : "open";
            nav.classList.toggle(openClass);
            setExpanded(nav.classList.contains(openClass));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("open", "mobile-open");
                setExpanded(false);
            });
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && (nav.classList.contains("open") || nav.classList.contains("mobile-open"))) {
                nav.classList.remove("open", "mobile-open");
                setExpanded(false);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        updateNavbarAuth();
        setupMobileMenu();
    });

    window.PrepPro = {
        KEYS: KEYS,
        getJSON: getJSON,
        setJSON: setJSON,
        removeKey: removeKey,
        isValidEmail: isValidEmail,
        getAccounts: getAccounts,
        getSession: getSession,
        registerDemoUser: registerDemoUser,
        loginDemoUser: loginDemoUser,
        logoutDemoUser: logoutDemoUser,
        logActivity: logActivity
    };
})(window, document);
