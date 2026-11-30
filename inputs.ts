function getInfo(){
   const usernameInput = document.getElementById('userName') as HTMLInputElement;
   const userEmailInput = document.getElementById('userEmail') as HTMLInputElement;
   const ageInput = document.getElementById('age') as HTMLInputElement;


   const username:string = usernameInput.value;
   const userEmail:string = userEmailInput.value;
    const age:string = ageInput.value;
   console.log(`Username: ${username}, Email: ${userEmail}, Age: ${age}`);
}