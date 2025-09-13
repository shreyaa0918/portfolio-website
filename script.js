// Step 1: Toggle Navigation Menu for Mobile Devices
const menuToggleButton = document.getElementById('menu-toggle'); // Hamburger icon
const navMenu = document.getElementById('nav-menu'); // Navigation menu

function toggleMenu() {
    navMenu.classList.toggle('active'); // Add/remove class to show/hide menu
    menuToggleButton.classList.toggle('active'); // Toggle hamburger icon to close/expand
}

menuToggleButton.addEventListener('click', toggleMenu); // Add event listener to the button

// Step 2: Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('nav a'); // Select all nav links

// Add smooth scrolling behavior to links
navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault(); // Prevent default link behavior
        const targetId = link.getAttribute('href').substring(1); // Get section id
        const targetElement = document.getElementById(targetId);

        // Scroll smoothly to the target section
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Adjusted for the header height
            behavior: 'smooth',
        });
    });
});

// Step 3: Filter Projects (by Category)
const filterButtons = document.querySelectorAll('.filter-btn');
const allProjects = document.querySelectorAll('.project');

function filterProjects(category) {
    allProjects.forEach(project => {
        if (category === 'all' || project.classList.contains(category)) {
            project.style.display = 'block'; // Show matching projects
        } else {
            project.style.display = 'none'; // Hide non-matching projects
        }
    });
}

// Event listeners for the filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        const category = button.getAttribute('data-category');
        filterProjects(category);
    });
});

// Step 4: Lightbox for Project Images
const projectImages = document.querySelectorAll('.project img');
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImage = document.getElementById('lightbox-image');
const closeLightbox = document.getElementById('close-lightbox');

function openLightbox(imageSrc) {
    lightboxImage.src = imageSrc; // Set the lightbox image source
    lightboxModal.style.display = 'block'; // Show the modal
}

// Close the lightbox modal when clicked
closeLightbox.addEventListener('click', function() {
    lightboxModal.style.display = 'none'; // Hide the modal
});

// Open lightbox when any project image is clicked
projectImages.forEach(image => {
    image.addEventListener('click', function() {
        openLightbox(image.src);
    });
});

// Step 5: Contact Form Validation
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formFeedback = document.getElementById('form-feedback');

// Function to check form fields
function validateForm() {
    let valid = true;
    let feedbackMessage = '';

    // Check name field
    if (nameInput.value.trim() === '') {
        valid = false;
        feedbackMessage += 'Please enter your name.\n';
    }

    // Check email field
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        valid = false;
        feedbackMessage += 'Please enter a valid email address.\n';
    }

    // Check message field
    if (messageInput.value.trim() === '') {
        valid = false;
        feedbackMessage += 'Please enter a message.\n';
    }

    if (!valid) {
        formFeedback.textContent = feedbackMessage;
        formFeedback.style.color = 'red'; // Show feedback in red
    } else {
        formFeedback.textContent = 'Form submitted successfully!';
        formFeedback.style.color = 'green'; // Success feedback in green
    }

    return valid;
}

// Event listener for form submission
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting normally
    if (validateForm()) {
        contactForm.reset(); // Reset form after successful submission
        formFeedback.textContent = 'Thank you for contacting us!';
        formFeedback.style.color = 'green';
    }
});