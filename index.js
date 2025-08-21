let homeScore = 0
let awayScore = 0

let homePts = document.getElementById("home-score")
let awayPts = document.getElementById("away-score")

function homePlusOne() {
    homeScore += 1
    homePts.textContent = homeScore
}

function homePlusTwo() {
    homeScore += 2
    homePts.textContent = homeScore
}

function homePlusThree() {
    homeScore += 3
    homePts.textContent = homeScore
}

function awayPlusOne() {
    awayScore += 1
    awayPts.textContent = awayScore
}

function awayPlusTwo() {
    awayScore += 2
    awayPts.textContent = awayScore
}

function awayPlusThree() {
    awayScore += 3
    awayPts.textContent = awayScore
}

function reset() {
    homeScore = 0
    awayScore = 0
    homePts.textContent = homeScore
    awayPts.textContent = awayScore
}