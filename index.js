let players = [];
let numbers = [];
let counters = [];

let eliminationSound = new Audio("./sounds/death.mp3");
eliminationSound.volume = 0.25;
const volumeControl = document.getElementById("volume-control");
volumeControl.addEventListener("input", function () {
    eliminationSound.volume = this.value / 100;
});

function openInputPopup() {
    document.getElementById("inputModal").style.display = "flex";

    // Automatically put cursor in input
    document.getElementById("numPlayers").focus();
}

function validateform(numPlayers, Interval, numSurvivors) {
    var numPlayersError = document.getElementById("numPlayersError");
    var intervalError = document.getElementById("intervalError");
    var numSurvivorsError = document.getElementById("numSurvivorsError");

    numPlayersError.textContent = "";
    intervalError.textContent = "";
    numSurvivorsError.textContent = "";

    document.getElementById("numPlayers_text").textContent = "Players: " + numPlayers;
    document.getElementById("Interval_text").textContent = "Interval: " + Interval;

    let valid = true;

    if (numPlayers == "") {
        numPlayersError.textContent = "Please enter the number of players.";
        valid = false;
    }

    if (Interval == "") {
        intervalError.textContent = "Please enter the elimination interval";
        valid = false;
    }

    if (numSurvivors == "") {
        numSurvivorsError.textContent = "Please enter the number of survivors";
        valid = false;
    }

    if (
        numPlayers !== "" &&
        numSurvivors !== "" &&
        Number(numSurvivors) > Number(numPlayers)
    ) {
        numSurvivorsError.textContent =
            "Number of survivors cannot be larger than the number of players";
        valid = false;  
    }

    return valid
}

function submitInput() {
    var numPlayers = document.getElementById("numPlayers").value;
    var Interval = document.getElementById("Interval").value;
    var numSurvivors = document.getElementById("numSurvivors").value;
    if (validateform(numPlayers, Interval, numSurvivors) == false) {
        return
    } else {
        var numPlayers = Number(numPlayers);
        var Interval = Number(Interval);
        var numSurvivors = Number(numSurvivors);
        // Close popup
        document.getElementById("inputModal").style.display = "none";
        Solution = josephus(numPlayers, Interval, numSurvivors);
        createPlayers(numPlayers, Solution);
        createPlayersSolution(numPlayers, Solution);
        if (numSurvivors > 1) {
            survivor_text = " Survivors: ";
        } else survivor_text = " Survivor: "
        
        document.getElementById("Solution_text").textContent = "The " + numSurvivors + survivor_text + Solution;
        let eliminations = getElims(numPlayers, Interval, numSurvivors);
        runElimination(Interval,eliminations)
    }
    
}

function closeModal() {
    document.getElementById("inputModal").style.display = "none";
}

function createPlayers(numberOfPlayers, Solution) {

    const circle = document.getElementById("player_circle");
    const numberLayer = document.getElementById("player_numbers");
    const counterLayer = document.getElementById("player_counters");

    circle.querySelectorAll(".player").forEach(player => player.remove());

    numberLayer.innerHTML = "";
    counterLayer.innerHTML = "";

    players = [];
    numbers = [];
    counters = [];

    for (let i = 0; i < numberOfPlayers; i++) {

        const player = document.createElement("div");
        player.className = "player";

        let current;

        if (Solution.includes(i + 1)) {
            current = "./images/knight2.png";
        } else {
            current = "./images/knight2.png";
        }

        player.innerHTML = `
            <img src="${current}">
        `;

        player.dataset.player = i + 1;

        const number = document.createElement("span");
        number.className = "player-number";
        number.textContent = i + 1;

        const counter = document.createElement("div");
        counter.className = "counter";

        counter.innerHTML = `
            <img src="./images/sword.png">
            <span></span>
        `;

        circle.appendChild(player);
        numberLayer.appendChild(number);
        counterLayer.appendChild(counter);

        players.push(player);
        numbers.push(number);
        counters.push(counter);
    }

    layoutPlayers();
}

function createPlayersSolution(numberOfPlayers, Solution) {

    const circle = document.getElementById("player_circle_solution");
    const numberLayer = document.getElementById("player_numbers_solution");

    circle.querySelectorAll(".player_solution").forEach(player => player.remove());
    numberLayer.innerHTML = "";
    players_solution = [];
    numbers_solution = [];

    for (let i = 0; i < numberOfPlayers; i++) {

        const player = document.createElement("div");
        player.className = "player_solution";

        let current;
        let imageClass;

        if (Solution.includes(i + 1)) {
            current = "./images/shield2.png";
            imageClass = "knight";
        } else {
            current = "./images/grave1.png";
            imageClass = "grave";
        }

        player.innerHTML = `
            <div class="counter">
                <img src="./images/sword.png">
                <span></span>
            </div>
            <img class="${imageClass}" src="${current}">
        `;

        player.dataset.player = i + 1;

        const number = document.createElement("span");
        number.className = "player-number-solution";
        number.textContent = i + 1;

        circle.appendChild(player);
        numberLayer.appendChild(number);

        players_solution.push(player);
        numbers_solution.push(number);
    }

    layoutPlayersSolution();
}

function layoutPlayers() {

    const circle = document.getElementById("player_circle");
    const numberOfPlayers = players.length;

    if (numberOfPlayers === 0) return;

    const radius = circle.clientWidth * 0.40;
    const increment = 360 / numberOfPlayers;

    for (let i = 0; i < numberOfPlayers; i++) {

        const angle = (i * increment) - 90;
        const radians = angle * Math.PI / 180;

        const x =
            radius * Math.cos(radians) +
            circle.clientWidth / 2;

        const y =
            radius * Math.sin(radians) +
            circle.clientHeight / 2;

        // Position player
        players[i].style.left = x + "px";
        players[i].style.top = y + "px";

        // Position number
        numbers[i].style.left = x + "px";
        numbers[i].style.top = y + "px";

        // Position counter
        counters[i].style.left = x + "px";
        counters[i].style.top = y + "px";
    }
}

function layoutPlayersSolution() {

    const circle2 = document.getElementById("player_circle_solution");

    const numberOfPlayers = players_solution.length;

    if (numberOfPlayers === 0) {
        return;
    }

    const radius = circle2.clientWidth * 0.40;
    const increment = (360 / numberOfPlayers);

    for (let i = 0; i < numberOfPlayers; i++) {

        const angle = (i * increment) - 90;

        const radians = angle * Math.PI / 180;

        const x =
            radius * Math.cos(radians) +
            circle2.clientWidth / 2;

        const y =
            radius * Math.sin(radians) +
            circle2.clientHeight / 2;

        players_solution[i].style.left = x + "px";
        players_solution[i].style.top = y + "px";
        numbers_solution[i].style.left = x + "px";
        numbers_solution[i].style.top = y + "px";
    }
}

function getElims(players, interval, elims) {
    let result = [];
    let tester = [];

    for (let i = 0; i < players; i++) {
        tester.push(i);
    }

    let index = 0;
    let count = 1;

    while (tester.length !== elims) {
        if (index === tester.length) {
            index = 0;
        }

        if (count === interval) {
            result.push(index);
            tester.splice(index, 1);
            count = 0;
            index = index - 1;
        }

        index = index + 1;
        count = count + 1;
    }

    return result;
}

async function runElimination(interval, elims) {

    let tester = [...players];
    let index = 0;
    let count = 1;
    let killcount = 0;

    while (killcount < elims.length) {

        if (index === tester.length) {
            index = 0;
        }

        const player = tester[index];
        const playerIndex = players.indexOf(player);

        const counter = counters[playerIndex];
        const counterText = counter.querySelector("span");

        counterText.textContent = count;
        counter.style.display = "block";

        if (count === interval) {
            counter.classList.add("eliminating");
        } else {
            counter.classList.remove("eliminating");
        }

        await new Promise(resolve => setTimeout(resolve, 500));

        if (count === interval) {
            eliminationSound.currentTime = 0;
            eliminationSound.play();

            const number = numbers[playerIndex];

            player.remove();
            number.remove();
            counter.remove();

            tester.splice(index, 1);

            if (playerIndex !== -1) {
                players.splice(playerIndex, 1);
                numbers.splice(playerIndex, 1);
                counters.splice(playerIndex, 1);
            }

            killcount++;

            // Reposition remaining players
            layoutPlayers();

            count = 0;
            index = index - 1;

        } else {

            // Hide sword and number
            counter.style.display = "none";
            counterText.textContent = "";
            counter.classList.remove("eliminating");
        }

        index = index + 1;
        count = count + 1;
    }
}

function josephus(n, p, m) {
    let c = [];
    let returnArray = [];

    for (let i = 0; i < n; i++) {
        c.push(i);
    }

    let position = 0;

    while (c.length > m) {
        position = (position + p - 1) % (c.length);
        c.splice(position, 1);
    }

    if (c.length === 1) {
        returnArray.push(c[0] + 1);
        return returnArray;
    } else {
        // Convert from 0-based positions to 1-based positions
        for (let i = 0; i < c.length; i++) {
            c[i] = c[i] + 1;
        }

        return c;
    }
}

window.addEventListener("resize", layoutPlayers);
window.addEventListener("resize", layoutPlayersSolution);