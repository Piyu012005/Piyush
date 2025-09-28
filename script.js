document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.getElementById('loginForm');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');

  togglePasswordBtn.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? 'Show' : 'Hide';
  });

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;

    // basic front-end validation
    if (!email || !password) {
      alert('Please fill all fields.');
      return;
    }

    // send login request (example)
    console.log('Logging in with', { email, password });
    // TODO: replace with your API call (fetch / axios / etc.)
  });
});
