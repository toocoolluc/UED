// ========================================
// Mobile Navigation Menu
// ========================================

// Selects the mobile menu button and navigation menu
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}


// ========================================
// Contact Form Validation
// ========================================

// Selects the contact form and message display area
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Runs validation when the form is submitted
contactForm.addEventListener('submit', function (e) {

    // Prevents the page from refreshing after submission
    e.preventDefault();

    // Retrieves and removes extra spaces from user inputs
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Checks whether all required fields have been completed
    if (!name || !email || !message) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please fill in all required fields.';
        return;
    }

    // Regular expression used to validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Checks if the entered email matches a valid format
    if (!emailPattern.test(email)) {
        formMessage.style.color = 'red';
        formMessage.textContent = '✗ Please enter an email in the format name@example.com';
        return;
    }

    // Displays success message when validation passes
    formMessage.style.color = 'green';
    formMessage.textContent =
        'Thank you! Your message has been submitted (prototype only).';

    // Clears the form fields after successful submission
    contactForm.reset();


});

let cartCount = 0;

function addToCart(productName) {

    cartCount++;

    const cartElement =
        document.getElementById("cartCount");

    if (cartElement) {
        cartElement.textContent = cartCount;
    }

    alert(productName + " added to cart!");
}

function searchProduct() {

    const searchText = document
        .getElementById("searchBar")
        .value
        .toLowerCase();

    const products = document.querySelectorAll(".product-card");

    let found = false;

    products.forEach(product => {

        const title = product
            .querySelector(".product-title")
            .textContent
            .toLowerCase();

        if (title.includes(searchText)) {

            product.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            product.style.border =
                "4px solid #ffcb05";

            setTimeout(() => {
                product.style.border =
                "2px solid #ffcb05";
            }, 3000);

            found = true;
        }
    });

    if (!found) {
        alert("Product not found.");
    }
}