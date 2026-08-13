// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Element Selectors
  const roleButtons = document.querySelectorAll('.role-pill');
  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const eyeIcon = document.getElementById('eyeIcon');
  const signInForm = document.getElementById('signInForm');
  const submitBtn = signInForm.querySelector('.btn-primary-signin');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSpinner = submitBtn.querySelector('.btn-spinner');

  // Role Selection Logic
  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all pills
      roleButtons.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked pill
      btn.classList.add('active');

      // Populate demo email address
      const demoEmail = btn.getAttribute('data-email');
      if (demoEmail) {
        emailInput.value = demoEmail;
        emailInput.placeholder = demoEmail;
      }
    });
  });

  // Password Visibility Toggle
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';

      // Re-render icon
      if (isPassword) {
        eyeIcon.setAttribute('data-lucide', 'eye-off');
      } else {
        eyeIcon.setAttribute('data-lucide', 'eye');
      }
      
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  }

  // Form Submit Handler
  signInForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const activeRoleBtn = document.querySelector('.role-pill.active');
    const roleName = activeRoleBtn ? activeRoleBtn.querySelector('span').textContent : 'User';

    // Show loading spinner
    btnText.textContent = 'Authenticating...';
    btnSpinner.classList.remove('hidden');
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.textContent = `Welcome, ${roleName}!`;
      btnSpinner.classList.add('hidden');

      setTimeout(() => {
        btnText.textContent = 'Sign in to TeaGuard';
        submitBtn.disabled = false;
      }, 2000);
    }, 1000);
  });
});
