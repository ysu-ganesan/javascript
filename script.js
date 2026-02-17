function checkAge() {

    let age = document.getElementById("ageInput").value;

    age = Number(age); // type conversion

    if (age >= 18) {
        document.getElementById("result").innerText = "You are eligible!";
    } else if (age > 0) {
        document.getElementById("result").innerText = "You are not eligible.";
    } else {
        document.getElementById("result").innerText = "Please enter a valid age.";
    }
}
