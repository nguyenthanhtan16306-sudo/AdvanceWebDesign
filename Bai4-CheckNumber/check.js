const checkNumber = () => {
    const numberInput = document.getElementById("number");
    const result = document.getElementById("result");
    const value = numberInput.value;

    if (value === "") {
        result.innerText = "Please enter a number.";
        return;
    }

    result.innerText = Number(value) % 2 === 0 ? "Even" : "Odd";
};
