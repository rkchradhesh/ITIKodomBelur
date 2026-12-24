document.getElementById("show").addEventListener("change", function () {
  document.getElementById("pwd").type = this.checked ? "text" : "password";
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var id = document.getElementById("sid").value.trim();
  var pw = document.getElementById("pwd").value;
  var idE = document.getElementById("sidErr");
  var pwE = document.getElementById("pwdErr");
  var msg = document.getElementById("msg");
  idE.textContent = ""; pwE.textContent = ""; msg.textContent = "";
  var ok = true;

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var idRe = /^[A-Za-z0-9]{6,15}$/;

  if (id === "") {
    idE.textContent = "Student ID or email is required."; ok = false;
  } else if (!emailRe.test(id) && !idRe.test(id)) {
    idE.textContent = "Enter a valid email or 6-15 letter/digit ID."; ok = false;
  }

  if (pw === "") {
    pwE.textContent = "Password is required."; ok = false;
  } else if (pw.length < 8 || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) {
    pwE.textContent = "Password must be 8+ characters with letters and numbers."; ok = false;
  }

  if (ok) {
    msg.style.color = "green";
    msg.textContent = "Validation successful. Logging in...";
  } else {
    msg.style.color = "#c00";
    msg.textContent = "Please fix the errors above.";
  }
});
