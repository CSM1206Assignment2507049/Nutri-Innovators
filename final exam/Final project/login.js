function showError(container, message) {
  container.innerHTML = '<div class="error-msg">' + message + '</div>';
}

document.getElementById("loginBtn").addEventListener("click", function () {
  const username = document.getElementById("usernameInput").value.trim();
  const password = document.getElementById("passwordInput").value.trim();
  const loginError = document.getElementById("loginError");

  if (username === "student" && password === "1234") {
    // correct login -> go to the calculator page
    window.location.href = "calculator.html";
  } else {
    showError(loginError, "Invalid username or password.");
  }
});