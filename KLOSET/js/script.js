

// =====================================
// KLOSET - JAVASCRIPT FUNCTIONALITY
// =====================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close the mobile menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";

    });

});


// 2. PRODUCT CATEGORY FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight selected button

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Display products belonging to the selected category

        products.forEach(function(product) {

            const productCategory = product.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

        // Clear search when changing category

        document.querySelector("#product-search").value = "";

    });

});


// 3. PRODUCT SEARCH FUNCTIONALITY

const searchInput = document.querySelector("#product-search");

searchInput.addEventListener("input", function() {

    const searchTerm = searchInput.value.toLowerCase();

    products.forEach(function(product) {

        const productName = product.querySelector("h3")
                                  .textContent.toLowerCase();

        const matchesSearch = productName.includes(searchTerm);

        const activeButton = document.querySelector(".filter-btn.active");

        const selectedCategory = activeButton.dataset.filter;

        const matchesCategory =
            selectedCategory === "all" ||
            product.dataset.category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// 4. ORDER FORM VALIDATION

const orderForm = document.querySelector("#order-form");

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        // Stop the form from submitting automatically

        event.preventDefault();

        // Check whether all required fields are valid

        if (!orderForm.checkValidity()) {

            orderForm.reportValidity();

            return;

        }

        // Display a confirmation message

        alert(
            "Thank you for choosing KLOSET! " +
            "Your order request has been recorded in this demo."
        );

        // Clear the form

        orderForm.reset();

    });

}
