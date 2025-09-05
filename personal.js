// Currently empty - ready for future JavaScript enhancements//
// Smooth scrolling for navigation links

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact form validation and submission handling
const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Simple validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  // Basic email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // If validation passes, you can handle form submission here
  // For now, just show a success message and reset the form
  alert('Thank you for your message, ' + name + '! I will get back to you soon.');
  form.reset();
});
