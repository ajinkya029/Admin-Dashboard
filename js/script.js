/*=========================================================
    ADMIN DASHBOARD
    JavaScript File

    Description:
    Shared JavaScript file for all pages.

    Features
    ✔ Dark Mode
    ✔ Active Navigation
    ✔ Search Tables
    ✔ Form Validation
    ✔ Notifications
    ✔ Utility Functions

=========================================================*/

/*=========================================================
    WAIT UNTIL PAGE LOADS
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();

    initializeNavigation();

    initializeThemeButton();

    initializeTableSearch();

    initializeForms();

    showWelcomeMessage();

});

/*=========================================================
    DARK MODE
=========================================================*/

function initializeTheme() {

    // Load saved theme

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

    }

}

function initializeThemeButton() {

    const button = document.getElementById("themeBtn");

    if (!button) return;

    button.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        // Save preference

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    });

}

/*=========================================================
    ACTIVE SIDEBAR LINK
=========================================================*/

function initializeNavigation() {

    const currentPage = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll(".sidebar a");

    links.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.parentElement.classList.add("active");

        } else {

            link.parentElement.classList.remove("active");

        }

    });

}

/*=========================================================
    TABLE SEARCH
=========================================================*/

function initializeTableSearch() {

    const searchBox = document.querySelector("#searchUser");

    const productSearch = document.querySelector("#searchProduct");

    if (searchBox) {

        filterTable(searchBox, "#userTable");

    }

    if (productSearch) {

        filterTable(productSearch, "#productTable");

    }

}

function filterTable(input, tableID) {

    input.addEventListener("keyup", function () {

        const filter = this.value.toLowerCase();

        const rows = document.querySelectorAll(`${tableID} tbody tr`);

        rows.forEach(row => {

            const text = row.textContent.toLowerCase();

            row.style.display = text.includes(filter)

                ? ""

                : "none";

        });

    });

}

/*=========================================================
    FORM SUBMISSION
=========================================================*/

function initializeForms() {

    const profileForm = document.getElementById("profileForm");

    if (profileForm) {

        profileForm.addEventListener("submit", e => {

            e.preventDefault();

            showNotification("✅ Profile updated successfully!");

        });

    }

    const passwordForm = document.getElementById("passwordForm");

    if (passwordForm) {

        passwordForm.addEventListener("submit", e => {

            e.preventDefault();

            showNotification("🔒 Password changed successfully!");

        });

    }

}

/*=========================================================
    EDIT BUTTONS
=========================================================*/

document.addEventListener("click", function (e) {

    if (e.target.matches(".edit-btn")) {

        showNotification("✏ Edit feature coming soon!");

    }

    if (e.target.matches(".delete-btn")) {

        const confirmDelete = confirm("Delete this record?");

        if (confirmDelete) {

            e.target.closest("tr").remove();

            showNotification("🗑 Record deleted.");

        }

    }

});

/*=========================================================
    SIMPLE NOTIFICATION
=========================================================*/

function showNotification(message) {

    const notification = document.createElement("div");

    notification.innerText = message;

    notification.style.position = "fixed";
    notification.style.top = "20px";
    notification.style.right = "20px";
    notification.style.background = "#2563eb";
    notification.style.color = "#fff";
    notification.style.padding = "15px 20px";
    notification.style.borderRadius = "8px";
    notification.style.boxShadow = "0 10px 20px rgba(0,0,0,.2)";
    notification.style.zIndex = "9999";
    notification.style.fontWeight = "500";

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.remove();

    }, 3000);

}

/*=========================================================
    WELCOME MESSAGE
=========================================================*/

function showWelcomeMessage() {

    console.log("===================================");

    console.log(" Admin Dashboard Loaded Successfully ");

    console.log("===================================");

}

/*=========================================================
    UTILITY FUNCTIONS
=========================================================*/

// Format Currency

function formatCurrency(value) {

    return "$" + Number(value).toLocaleString();

}

// Format Date

function formatDate(date) {

    return new Date(date).toLocaleDateString();

}

// Random Number

function randomNumber(min, max) {

    return Math.floor(

        Math.random() * (max - min + 1)

    ) + min;

}

/*=========================================================
    SAMPLE DASHBOARD DATA
=========================================================*/

const dashboard = {

    totalUsers: 2450,

    revenue: 125000,

    orders: 860,

    visitors: 18450

};

console.table(dashboard);

/*=========================================================
    END OF FILE
=========================================================*/