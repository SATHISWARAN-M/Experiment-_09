/* Event Registration - form handling */

document.querySelector('.registration-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = this.querySelector('.btn-submit');
  const originalText = btn.textContent;

  // Simulate registration submission
  btn.textContent = 'Registering...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Registered Successfully!';
    btn.style.background = '#10b981';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '#6366f1';
      btn.disabled = false;
      this.reset();
      alert('Thank you for registering for the event!');
    }, 1500);
  }, 1200);
});
