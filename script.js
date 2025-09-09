// formulario.js

document.addEventListener("DOMContentLoaded", () => {
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm-password");
  const passwordStrength = document.getElementById("password-strength");
  const form = document.getElementById("form");

  function checkPasswordStrength(pwd) {
    let strength = 0;
    if (pwd.length > 5) strength++;
    if (pwd.match(/[A-Z]/)) strength++;
    if (pwd.match(/[0-9]/)) strength++;
    if (pwd.match(/[\W]/)) strength++; // caracteres especiales
    return strength;
  }

  password.addEventListener("input", () => {
    const strength = checkPasswordStrength(password.value);
    passwordStrength.className = "password-strength"; // reset
    if (strength <= 1) {
      passwordStrength.classList.add("weak");
    } else if (strength === 2 || strength === 3) {
      passwordStrength.classList.add("medium");
    } else if (strength >= 4) {
      passwordStrength.classList.add("strong");
    }
  });

  form.addEventListener("submit", (e) => {
    if (password.value !== confirmPassword.value) {
      e.preventDefault();
      alert("Las contraseñas no coinciden. Por favor, verifica.");
      confirmPassword.focus();
    }
  });
});