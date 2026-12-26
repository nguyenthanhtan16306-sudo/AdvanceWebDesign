let a = 5;

function ham1() {
    let a1 = 20;
    console.log("a bên trong ham1 =", a);
    console.log("a1 bên trong ham1 =", a1);
}

ham1();
console.log("a bên ngoài ham1 =", a);
// console.log(a1); // a1 chỉ tồn tại bên trong ham1.
