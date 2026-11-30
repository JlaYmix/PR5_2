'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');

let login = localStorage.getItem('login');

window.disableScroll = function () {
  document.body.dbScrollY = window.scrollY;
  document.body.style.cssText = `
    position: fixed;
    top: ${-window.scrollY}px;
    left: 0;
    width: 100%;
    overflow: hidden;
    height: 100vh;
  `;
};

window.enableScroll = function () {
  document.body.style.cssText = '';
  window.scroll({ top: document.body.dbScrollY });
};

function toggleModalAuth() {
  modalAuth.classList.toggle('is-open');
  clearError();
  if (modalAuth.classList.contains('is-open')) {
    disableScroll();
    loginInput.focus();
  } else {
    enableScroll();
  }
}

function showError(input) {
  input.classList.add('is-error');
}

function clearError() {
  loginInput.classList.remove('is-error');
  passwordInput.classList.remove('is-error');
}

modalAuth.addEventListener('click', function (event) {
  if (event.target === modalAuth) {
    toggleModalAuth();
  }
});

loginInput.addEventListener('input', function () {
  loginInput.classList.remove('is-error');
});

passwordInput.addEventListener('input', function () {
  passwordInput.classList.remove('is-error');
});

function authorized() {
  function logOut() {
    login = null;
    localStorage.removeItem('login');

    buttonAuth.style.display = '';
    userName.style.display = '';
    buttonOut.style.display = '';
    userName.textContent = '';

    buttonOut.removeEventListener('click', logOut);
    checkAuth();
  }

  userName.textContent = login;

  buttonAuth.style.display = 'none';
  userName.style.display = 'inline';
  buttonOut.style.display = 'flex';

  buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
  function logIn(event) {
    event.preventDefault();

    const loginValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    clearError();

    if (!loginValue) {
      showError(loginInput);
    }
    if (!passwordValue) {
      showError(passwordInput);
    }
    if (!loginValue || !passwordValue) {
      (loginValue ? passwordInput : loginInput).focus();
      return;
    }

    login = loginValue;
    localStorage.setItem('login', login);

    toggleModalAuth();
    buttonAuth.removeEventListener('click', toggleModalAuth);
    closeAuth.removeEventListener('click', toggleModalAuth);
    logInForm.removeEventListener('submit', logIn);
    logInForm.reset();
    checkAuth();
  }

  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

checkAuth();
