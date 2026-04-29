const form = document.getElementById('contact-form');

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const data = new FormData(form);

  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  });

  if (response.ok) {
    form.reset();
    document.querySelector('.form-success-message').hidden = false;
  }
});