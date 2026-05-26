const button = document.querySelector("#Calculator");
const message = doument.querySelector("#message");

function calculateScore(testOne, testTwo) {
    const total = testOne + testTwo;
    return total;
}

function showResult(name, score) {
    message.textContent = `${name}, your total score is ${score}`;
}

button.addEventListener("click", function() {
    const studentName = prompt ("Enter your name: ");
    const firstScore = Number(prompt("Enter your first score: "));
    const secondScore = Number(prompt("Enter your second score: "));

    const finalScore = calculateScore(firstScore, secondScore);
    showResult(studentName, finalScore);
})