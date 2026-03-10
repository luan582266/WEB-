const element = document.getElementById("mybutton");
console.log(element);

function handle() {
    console.log("you click a button")
}
const handleClickBtn = () => {
    console.log("you click a button")
}
element.addEventListener("click", handleClickBtn()
);
console.log(element)