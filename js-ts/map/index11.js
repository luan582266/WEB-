const array1 = [1, 4, 9, 16];

array1.forEach((element, index) => {
    console.log("index = ", index, " value = ", element)
})

const map1 = array1.map((element, index) => {
    return element * 2; 
})
console.log(map1); 

const map2 = array1.map((element) => element * 3);
console.log(map2);