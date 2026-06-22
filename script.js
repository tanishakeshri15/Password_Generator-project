let generateBtn = document.getElementById("generateBtn");
let passwordText = document.getElementById("password");
let lengthInput = document.getElementById("length");

//to generate password when the button is clicked
generateBtn.addEventListener("click" , function()
{
    let length = Number(lengthInput.value);
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    //since math.random() given gives decimals between 0 and 1 which is very small therefore we multiply it with the length
    for(let i=0; i<length; i++)
    {
        //to generate a random index
         let randomIndex = Math.floor(Math.random()*chars.length)
         password = password + chars[randomIndex];
    }
    passwordText.innerText = password;
});