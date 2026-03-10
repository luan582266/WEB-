const myBtnElement = document.getElementById("myBtn"); 
const myTextElement = document.getElementById("myText");
const mybackBtn = document.getElementById("backBtn");

console.log(myBtnElement, myTextElement, mybackBtn);

myBtnElement.addEventListener("click", () => {
    console.log("Click me");
    myTextElement.style.color = "white";
    myTextElement.style.background = "black";
    myTextElement.classList.add("Do", "Trieu", "Luan")
})

mybackBtn.addEventListener("click", () => {
    myTextElement.style.color = "red"; 
    myTextElement.style.backgroundcolor = "unset"; 
    myTextElement.classList.remove("Do", "Trieu", "Luan")
})