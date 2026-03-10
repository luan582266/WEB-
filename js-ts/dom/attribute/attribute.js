const firstlink = document.querySelector("a"); // lay ra the first link trong trang
console.log(firstlink); 
// Neu the a ton tai thi lay ra gia tri cua thuoc tinh href, neu khong thi thong bao khong tim thay the a nao trong trang
if (firstlink) {
    const linkhref = firstlink.getAttribute("href"); // lay ra gia tri cua thuoc tinh href
    console.log(linkhref);
}
else {
    console.log("Khong tim thay the a nao trong trang");
}

firstlink.setAttribute("target", "_blank"); // them thuoc tinh target vao the a

const links = document.querySelectorAll("a"); // lay ra tat ca cac the a trong trang
links.forEach(link => {
    const linkhref = link.getAttribute("href"); // lay ra gia tri cua thuoc tinh href
    console.log(linkhref);
});

links.forEach((singlelink) => {
    singlelink.setAttribute("target", "_blank"); // them thuoc tinh target vao tung the a
})

const item1 = document.querySelector(".list"); // lay ra the co class la list
console.log(item1.hasAttribute("class")); // kiem tra xem the co thuoc tinh class hay khong
const item2 = document.querySelector("#list_about"); // lay ra the co id la list_about
console.log(item2.hasAttribute("style")); // kiem tra xem the co thuoc tinh style hay khong

item2.removeAttribute("style"); // xoa thuoc tinh style cua the
console.log(item2.hasAttribute("style")); // kiem tra xem the co thuoc tinh style hay khong sau khi da xoa