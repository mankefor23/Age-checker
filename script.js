//step 1: declare a variable to store the name input of the user
let userNameinput = document.getElementById('userNameinput')
//step 2: declare a variable to store the age input of the user
let userAgeinput = document.getElementById('userAgeinput') 
// step 3: declare a variable to store the button element
let checkButton = document.getElementById('checkButton')
// step 4: declare a variable to store the app's response to the user
let appResponse = document.getElementById('appResponse')

//step 5: Add a click event listerner to the check button
checkButton.addEventListener //('click', checkuserName)

// step 6: Add a click event listerner to the check button
checkButton.addEventListener('click', checkuserAge)

// step 8: create a function to check the user's age and name using if-else statements
function checkuserAge(){
    console.log(userAgeinput);
    if(userAgeinput.value <= 18){
        appResponse.textContent =`Hello Precious ${name}, you are not eligible to vote`;
    }
    else{
        appResponse.textContent =`Hello Precious ${name}, you are eligible to vote.!`;
    }

}
