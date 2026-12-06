document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* =========================================
       IMAGE FALLBACK HANDLER
    ========================================= */
    document.querySelectorAll(".company-logo img").forEach(function (img) {
        img.addEventListener("error", function () {
            img.style.display = "none";
            if (img.parentElement) {
                img.parentElement.classList.add("logo-fallback");
            }
        });
    });

    /* =========================================
       COMPANY SEARCH
    ========================================= */
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const companyCards = document.querySelectorAll(".company-card");
    const noResults = document.getElementById("noResults");

    function searchCompanies() {
        if (!searchInput) {
            return;
        }
        const searchValue = searchInput.value.trim().toLowerCase();
        let found = false;

        companyCards.forEach(function (card) {
            const companyName = (card.getAttribute("data-company") || "").toLowerCase();
            if (searchValue === "" || companyName.includes(searchValue)) {
                card.style.display = "";
                found = true;
            } else {
                card.style.display = "none";
            }
        });

        if (noResults) {
            if (!found && searchValue !== "") {
                noResults.classList.add("show");
            } else {
                noResults.classList.remove("show");
            }
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", searchCompanies);
    }

    if (searchInput) {
        searchInput.addEventListener("input", searchCompanies);
        searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                searchCompanies();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && searchInput && document.activeElement === searchInput) {
            searchInput.value = "";
            searchCompanies();
        }
    });
});
