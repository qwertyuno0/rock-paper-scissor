let userScore = 0;
let compScore = 0;

const moves = document.querySelectorAll(".move");
const msg = document.querySelector(".msg");
const user_score = document.querySelector("#user_score");
const comp_score = document.querySelector("#comp_score");

const getcomChoice = () => {
  const option = ["rock", "paper", "sciccor"];
  const randInx = Math.floor(Math.random() * 3);
  return option[randInx];
};

const Drawgame = () => {
  console.log("game is draw");
  msg.innerText = "game is draw, play again!";
  msg.style.backgroundColor = "rgb(6, 6, 77)";
  user_score.innerText = `${(userScore += 1)}`;
  comp_score.innerText = `${(compScore += 1)}`;
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    // you win changes
    console.log("you win!!");
    msg.innerText = `you win!,your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
    user_score.innerText = `${(userScore += 1)}`;
  } else {
    //  comp win changes
    console.log("you lose!!");
    msg.innerText = `you lose!!, ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
    comp_score.innerText = `${(compScore += 1)}`;
  }
};
const playgame = (userChoice) => {
  console.log("user choice is", userChoice);
  //   generate comp choice
  const compChoice = getcomChoice();
  console.log("computer choice is:", compChoice);
  //  draw game
  if (userChoice === compChoice) {
    Drawgame();
  } else {
    let userWin = true;
    // user = rock  comp = paper,sciccor
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    }
    // user = paper comp = rock, sciccor
    else if (userChoice === "paper") {
      userWin = compChoice === "sciccor" ? false : true;
    }
    // user = sciccor comp= rock, paper
    else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

moves.forEach((move) => {
  move.addEventListener("click", () => {
    let userChoice = move.getAttribute("id");
    playgame(userChoice);
  });
});
