"use strict";
function getInfo() {
    const usernameInput = document.getElementById('userName');
    const userEmailInput = document.getElementById('userEmail');
    const ageInput = document.getElementById('age');
    const username = usernameInput.value;
    const userEmail = userEmailInput.value;
    const age = ageInput.value;
    console.log(`Username: ${username}, Email: ${userEmail}, Age: ${age}`);
}
