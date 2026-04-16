document.addEventListener('DOMContentLoaded', function () {
  const passwordToggle = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm_password');
  const form = document.getElementById('registrationForm');
  const registerBtn = document.getElementById('registerBtn');

  if (passwordToggle && passwordInput && confirmInput) {
    passwordToggle.addEventListener('click', function () {
      const isVisible = passwordInput.type === 'text';
      passwordInput.type = isVisible ? 'password' : 'text';
      confirmInput.type = isVisible ? 'password' : 'text';
      passwordToggle.textContent = isVisible ? 'Show' : 'Hide';
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      const isValid = validateRegisterForm();
      if (!isValid) {
        event.preventDefault();
        return;
      }

      registerBtn.disabled = true;
      registerBtn.textContent = 'Registering...';
    });
  }

  const animateItems = document.querySelectorAll('[data-animate]');
  const observerOptions = {
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateItems.forEach((item) => observer.observe(item));
});

function validateRegisterForm() {
  let isValid = true;

  const fields = [
    { id: 'full_name', feedbackId: 'nameFeedback', message: 'Please enter your full name.' },
    { id: 'email', feedbackId: 'emailFeedback', message: 'Please enter a valid email address.' },
    { id: 'phone', feedbackId: 'phoneFeedback', message: 'Please enter your phone number.' },
    { id: 'department', feedbackId: 'departmentFeedback', message: 'Please select your department.' },
    { id: 'password', feedbackId: 'passwordFeedback', message: 'Please create a secure password.' },
    { id: 'confirm_password', feedbackId: 'confirmFeedback', message: 'Please confirm your password.' },
  ];

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const feedback = document.getElementById(field.feedbackId);

    if (!input || !feedback) return;

    if (!input.value.trim()) {
      feedback.textContent = field.message;
      isValid = false;
    } else {
      feedback.textContent = '';
    }
  });

  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm_password');
  const confirmFeedback = document.getElementById('confirmFeedback');

  if (passwordInput && confirmInput && confirmFeedback) {
    if (passwordInput.value && confirmInput.value && passwordInput.value !== confirmInput.value) {
      confirmFeedback.textContent = 'Passwords do not match.';
      isValid = false;
    }
  }

  return isValid;
}
