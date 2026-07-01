/*  Setting up the inital state of the game by initializing the RPS
    choices array, setting results to 0 wins, 0 ties, and 0 losses,
    populating our scoreboard with the inital results, creating an 
    event-listener on the Play Again button */

let selectionMade = false;
const rps = ["rock", "paper", "scissors"];
const results = {
    win: 0,
    tie: 0,
    loss: 0
};

for (let option in results) {
    document.getElementById(option).textContent = results[option];
}

document.getElementById('play-again').onclick = function (e) {
    resetBoard();
}

/*  This section creates event listeners for the three options your 
    user can pick. As long as a selection has NOT yet been made, 
    when the user selects an option, the playGame function is called
    with an argument containing the user's choice. */

document.getElementById('rock').onclick = function (e) {
    if (!selectionMade) playGame('rock');
}
document.getElementById('paper').onclick = function (e) {
    if (!selectionMade) playGame('paper');
}
document.getElementById('scissors').onclick = function (e) {
    if (!selectionMade) playGame('scissors');
}

/*  After the user has selected rock, paper, or scissors, the computer will 
    make its choice. Then the two outcomes will be compared to determine a 
    winner. Finally the results will be updated with the game's outcome and 
    the webpage will be updated. */

function playGame(userChoice) {
    const computerChoice = computerChooses();
    const outcome = compare(userChoice, computerChoice);
    updateResults(outcome);
    updateWebpage(userChoice, computerChoice, outcome);
}

/*  This function randomly chooses "rock", "paper", or "scissors" as 
    the computer's choice. */

function computerChooses() {
    let random = Math.floor(Math.random() * 3); // Devdocs JavaScripts/Math
    return rps[random];
}


/*  This function takes the two choices made and then calculates 
    the outcome of the game.  */

function compare(userChoice, computerChoice) {
    if (userChoice === rps[0] && computerChoice === rps[2]) {
        return "win";
    } else if (userChoice === rps[2] && computerChoice === rps[1]) {
        return "win";
    } else if (userChoice === rps[1] && computerChoice === rps[0]) {
        return "win";
    } else if (userChoice === computerChoice) {
        return "tie";
    } else {
        return "loss";
    }
}

/*  This function takes in the outcome of the game and updates 
    the results to reflect the outcome of the current game. */

function updateResults(outcome) {
    if (outcome === "win") {
        results.win++;
    } else if (outcome === "tie") {
        results.tie++;
    } else {
        results.loss++;
    }
    return;
}
/*  This function will update the webpage to reflect the user selection, 
    computer selection, the outcome of this game, and the overall scoreboard. */

function updateWebpage(userChoice, computerChoice, outcome) {

    selectionMade = true;

    // update the user choice
    document.getElementById('user-selection').textContent = `You chose ${userChoice}!`;
    document.getElementById(userChoice).style.cursor = "default";
    for (let option of rps) {
        if (option != userChoice) {
            document.getElementById(option).style.display = "none";
        }
    }
    // update the computer choice
    document.getElementById('computer-selection').textContent = `The computer chose ${computerChoice}!`;
    document.getElementById(`computer-${computerChoice}`).style.display = "inline-block";

    // update the results
    document.getElementById('game-outcome').textContent = (outcome === "loss") ? "You lost!" : `You ${outcome}!`
    document.getElementById(outcome).textContent = results[outcome];
}
/*  This function is called when the event listener on the "Play Again"
    button is triggered. It resets all the text and images to the initial
    state of game play, but does not remove the scores on the scoreboard. */

function resetBoard() {

    selectionMade = false;

    // reset the text on the board
    document.getElementById('user-selection').textContent = "Make your selection:";
    document.getElementById('computer-selection').textContent = "The computer chooses...";

    // reset the images on the board
    for (let option of rps) {
        document.getElementById(option).style.display = "inline-block";
        document.getElementById(option).style.cursor = "pointer";
        document.getElementById(`computer-${option}`).style.display = "none";
    }

    // reset the outcome message
    document.getElementById('game-outcome').textContent = "";
}