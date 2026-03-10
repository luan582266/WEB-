const username = document.getElementById("username");
const password = document.getElementById("password");
const btnLogin = document.getElementById("loginButton");

btnLogin.addEventListener("click", () => {
    const usernameValue = username.value;
    const passwordValue = password.value;
    if (usernameValue === "dotrieuluan" && passwordValue === "29042006") {
        alert("Đăng nhập thành công!");
        window.location.href = "success.html";
    }
    else {
        alert("Đăng nhập thất bại!");
        username.style.borderColor = "red";
        password.style.borderColor = "red";
    }
    console.log(username.value, password.value);
})