let tong = 0;
let tongLe = 0;
let tongChan = 0;

for (let i = 0; i <= 5; i++) {
    tong += i;
}

let i = 0;
while (i <= 5) {
    if (i % 2 === 0) {
        tongChan += i;
    } else {
        tongLe += i;
    }

    i++;
}

console.log(tong, tongLe, tongChan);