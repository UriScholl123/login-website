function checkLogin() {
  if (document.getElementById("password").value === "123") {
    document.body.style.backgroundColor = "#ffffff";
  }
}


function switchScreen() {
    document.getElementById("bg-box").classList.toggle("rotated");
    document.getElementById("username").classList.toggle("rotated");
    document.getElementById("password").classList.toggle("rotated");
    document.getElementById("login-button").classList.toggle("rotated");
    document.getElementById("create-account").classList.toggle("rotated");

    document.getElementById("login-button").disabled = true;
    document.getElementById("create-account").disabled = true;

    setTimeout(() => {
        document.getElementById("bg-box").classList.toggle("rotated");
        document.getElementById("username").classList.toggle("rotated");
        document.getElementById("password").classList.toggle("rotated");
        document.getElementById("login-button").classList.toggle("rotated");
        document.getElementById("create-account").classList.toggle("rotated");

        if (document.getElementById("create-account").textContent == "Don't have an account?") {
            document.getElementById("create-account").textContent = "Already have an account?";
            document.getElementById("login-button").textContent = "create account";

        }
        else {
            document.getElementById("create-account").textContent = "Don't have an account?";
            document.getElementById("login-button").textContent = "login";
        }

  }, 500);

  setTimeout(() => {
      document.getElementById("login-button").disabled = false;
      document.getElementById("create-account").disabled = false;
  }, 1000);
}
