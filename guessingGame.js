const secretNumber = Math.floor(Math.random() * 10) + 1; 

for (let i = 0; i<3; i++){
    let guess = prompt("Guess number from 1 to 10: "); 
        if (isNaN(guess)) {
            alert("Please enter a valid number.");
        continue;
        }
    guess = Number(guess);

    if (secretNumber < guess) {
        alert ("Your guess is higher than the secret number. ") 

    } else if (secretNumber === guess) {
        alert ("Congratulations! Your guess is correct.")
        break;

    } else {
        alert ("Your guess is too low.")
    }

    if (i === 2) {
        alert("Try again! The secret number was " + secretNumber);
}
}

 


