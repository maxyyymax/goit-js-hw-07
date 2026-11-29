'use strict';

const login = document.querySelector('.login-form');
login.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const email = formData.get('email').trim();
  const password = formData.get('password').trim();
  if (email === '' || password === '') {
    alert('All form fields must be filled in');
    return;
  }
  const userData = {
    email: email,
    password: password,
  };
  console.log(userData);
  event.currentTarget.reset();
});
