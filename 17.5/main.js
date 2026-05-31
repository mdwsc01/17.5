document.addEventListener("DOMContentLoaded", function () {
  const VALID_USERNAME = "huanrose@gmail.com";
  const VALID_PASSWORD = "123456";

  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const usernameInput = document.getElementById("username").value.trim();
    const passwordInput = document.getElementById("password").value;

    if (usernameInput === VALID_USERNAME && passwordInput === VALID_PASSWORD) {
      alert("Đăng nhập thành công");
    } else {
      alert("Đăng nhập thất bại");
    }
  });
});
