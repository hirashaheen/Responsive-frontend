// ============================================
// MOBILE NAV TOGGLE
// ============================================
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navList.parentElement.classList.toggle('is-open', !isOpen);
});

// Close mobile menu after clicking a link
navList.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navToggle.setAttribute('aria-expanded', 'false');
    navList.parentElement.classList.remove('is-open');
  }
});

// ============================================
// DARK MODE TOGGLE (state persisted only in memory for this session)
// ============================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
let isDark = false;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeIcon.textContent = isDark ? '☀️' : '🌙';
});

// ============================================
// CONTACT FORM VALIDATION
// ============================================
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const fields = {
  name: {
    input: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate: (v) => v.trim().length >= 2,
    message: 'Please enter your name (at least 2 characters).'
  },
  email: {
    input: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: 'Please enter a valid email address.'
  },
  message: {
    input: document.getElementById('message'),
    error: document.getElementById('messageError'),
    validate: (v) => v.trim().length >= 10,
    message: 'Message should be at least 10 characters.'
  }
};

function validateField(field) {
  const value = field.input.value;
  const valid = field.validate(value);
  field.input.closest('.form-field').classList.toggle('has-error', !valid);
  field.error.textContent = valid ? '' : field.message;
  return valid;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener('blur', () => validateField(field));
  field.input.addEventListener('input', () => {
    if (field.input.closest('.form-field').classList.contains('has-error')) {
      validateField(field);
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.values(fields).map(validateField);
  const allValid = results.every(Boolean);

  if (allValid) {
    formStatus.textContent = 'Thanks! Your message has been noted. (This is a demo form — no data is sent anywhere.)';
    form.reset();
  } else {
    formStatus.textContent = 'Please fix the highlighted fields before submitting.';
  }
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
