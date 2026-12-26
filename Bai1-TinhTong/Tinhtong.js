let S = 0;
let SC = 0;
let SL = 0;

for (let i = 1; i <= 5; i++) {
    S += i;
}

let i = 1;
while (i <= 5) {
    if (i % 2 == 0) {
        SC += i;
    } 
    else {
        SL += i;
    }

    i++;
}

console.log("Tổng=", S);
console.log("Tổng chẵn=", SC);
console.log("Tổng lẻ=", SL);