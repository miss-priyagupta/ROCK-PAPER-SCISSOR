let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user = document.querySelector("#user");
const comp = document.querySelector("#comp");


const gencompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const random = Math.floor(Math.random()*3);
    return options[random];
}

const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again";
    msg.style.backgroundColor = "yellow";
    msg.style.color = "black";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        user.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    } else {
        compScore++;
        comp.innerText = compScore;
        msg.innerText = `You lose ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("user choice is", userChoice);
    //generate comp choice
    const compChoice = gencompChoice();
    console.log("comp choice is", compChoice);
    if(userChoice === compChoice){
        //draw
        drawGame();
     } else {
            let userWin = true;
            if(userChoice === "rock"){
                userWin = compChoice === "paper" ? false:true;
            } else if(userChoice === "paper"){
                userWin = compChoice === "rock" ? true : false;
            } else {
                userWin = compChoice === "rock" ? false:true;
            }
            showWinner(userWin, userChoice, compChoice);
        }
}

choices.forEach( (choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});