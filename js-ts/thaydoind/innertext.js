const myBtnElement = document.getElementById("myBtn");

const myTextElement = document.getElementById("myText");
console.log(myBtnElement, myTextElement);

myBtnElement.addEventListener("click", () => {
    console.log("Click your button");
    // myTextElement.innerText = "Just the content with Luan";
    myTextElement.innerHTML = "<strong>Hello</strong>, <em>tu hoc lap trinh</em>";
})
const backBtnElement = document.getElementById("backBtn");

backBtnElement.addEventListener("click", () => {
    myTextElement.innerText = "myHTML";
})