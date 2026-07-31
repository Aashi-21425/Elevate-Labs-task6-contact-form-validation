const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

const successMessage = document.getElementById('successMessage');

// Regex for basic email format validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent actual form submission

  let isValid = true;

  // Reset previous states
  clearError(nameInput, nameError);
  clearError(emailInput, emailError);
  clearError(messageInput, messageError);
  successMessage.classList.remove('show');

  // Validate Name - must not be empty
  if (nameInput.value.trim() === '') {
    showError(nameInput, nameError, 'Name is required.');
    isValid = false;
  }

  // Validate Email - must not be empty and match regex
  if (emailInput.value.trim() === '') {
    showError(emailInput, emailError, 'Email is required.');
    isValid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    isValid = false;
  }

  // Validate Message - must not be empty
  if (messageInput.value.trim() === '') {
    showError(messageInput, messageError, 'Message cannot be empty.');
    isValid = false;
  }

  // If everything is valid, show success and reset form
  if (isValid) {
    successMessage.classList.add('show');
    form.reset();
  }
});

function showError(input, errorElement, message) {
  input.classList.add('invalid');
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.classList.remove('invalid');
  errorElement.textContent = '';
}