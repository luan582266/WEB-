class Circle {
    constructor(radius) {
        this.radius = radius;   
    }
    // instance method
    draw() {
    console.log("Phuong trinh duong tron co ban kinh la ");  
    }

    static calcArea(radius) {
        return Math.PI * radius * radius;
    }
}

const c1 = new Circle(10); 
const c2 = new Circle(5); 
// goi instance method
c1.draw(); 
c2.draw();

// goi static method
console.log(Circle.calcArea(10)); 
console.log(Circle.calcArea(5));