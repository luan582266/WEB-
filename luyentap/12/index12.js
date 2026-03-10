setInterval(
    () => 
        (time.innerText = new Date().
        toLocaleTimeString("es-US", { hour12: true })), 1000
); // Cập nhật thời gian mỗi giây (1000 milliseconds)