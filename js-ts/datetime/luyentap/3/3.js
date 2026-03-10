function timeSince(timestamp) {
    let now = new Date(); 
    console.log("Timestamp: " + now.getTime()); 
    let timeDiff = now.getTime() - timestamp; // Tính khoảng thời gian đã trôi qua
    // Math.floor() được sử dụng để làm tròn xuống số nguyên, đảm bảo rằng chúng ta có được số nguyên của giây, phút, giờ, ngày, tháng và năm.
    let seconds = Math.floor(timeDiff / 1000); // Chuyển đổi sang giây
    let mintues = Math.floor(seconds / 60); // Chuyển đổi sang phút
    let hours = Math.floor(mintues / 60); // Chuyển đổi sang giờ
    let days = Math.floor(hours / 24); // Chuyển đổi sang ngày
    let months = Math.floor(days / 30); // Chuyển đổi sang tháng
    let years = Math.floor(months / 12); // Chuyển đổi sang năm

    if (years > 0) {
        return `Online ${years} nam truoc`;
    }
    else if (months > 0) {
        return `Online ${months} thang truoc`;
    }
    else if (days > 0) {
        return `Online ${days} ngay truoc`;
    }
    else if (hours > 0) {
        return `Online ${hours} gio truoc`;
    }
    else if (mintues > 0) {
        return `Online ${mintues} phut truoc`;
    }
    else {
        return `Online ${seconds} giay truoc`;
    }
}
let timeOffline = 1772379823650; // Thời gian offline (timestamp)
console.log(timeSince(timeOffline)); // Gọi hàm và in kết quả ra console