const username = document.getElementById("username");
const password = document.getElementById("password");
const btnLogin = document.getElementById("loginButton");
// Biến đếm số lần nhập sai
let wrongAttempts = 0; 
// Thêm sự kiện click cho nút đăng nhập
btnLogin.addEventListener("click", (event) => {
    event.preventDefault(); // Ngăn chặn form submit mặc định

    const usernameValue = username.value.trim(); // Loại bỏ khoảng trắng ở đầu và cuối
    const passswordValue = password.value; 

    if (passswordValue.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự.");
        wrongAttempts++; 
    }
    else {
        // Kiểm tra xem mật khẩu có chứa ít nhất một chữ cái viết thường, một chữ cái viết hoa và một chữ số hay không
        let hasLowerCase = false; 
        let hasUpperCase = false; 
        let hasDigit = false; 

        for (let i = 0; i < passswordValue.length; i++) {
            const char = passswordValue.charAt(i); // xuat ra tung ky tu theo vi tri index
            if (char >= "a" && char <= "z") {
                hasLowerCase = true; 
            }
            else if (char >= "A" && char <= "Z") {
                hasUpperCase = true; 
            }
            else if (char >= "0" && char <= "9") {
                hasDigit = true; 
            }
        }
        // Kiểm tra kết quả và hiển thị thông báo
        if (hasLowerCase && hasUpperCase && hasDigit) {
            if (usernameValue === "dotrieuluan" && passswordValue === "Luan29042006") {
                alert("Đăng nhập thành công!");
                wrongAttempts = 0; 
                window.location.href = "trangvao.html";
            }
            else {
                alert("Tên đăng nhập hoặc mật khẩu không đúng.");
                wrongAttempts++;
            }
        }
        else {
            alert("Mật khẩu phải chứa ít nhất một chữ cái viết thường, một chữ cái viết hoa và một chữ số.");
            username.style.borderColor = "red";
            password.style.borderColor = "red";
            wrongAttempts++;
        }
    }
    // Kiểm tra số lần nhập sai
    if (wrongAttempts >= 5) {
        alert("Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau.");
        btnLogin.disabled = true; // Vô hiệu hóa nút đăng nhập
    }
})

