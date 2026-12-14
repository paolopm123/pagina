// Inicio de sesión solo para demostración. NO utilizar en producción.
(function () {
  const signOut = (event) => { event?.preventDefault(); sessionStorage.removeItem('dpaicoos_role'); location.replace('login.html'); };
  ['logoutTop', 'logoutSide'].forEach(id => { const b = document.getElementById(id); if (b) b.addEventListener('click', signOut); });
})();
