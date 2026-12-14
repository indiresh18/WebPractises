
function press(value) {

    let answer = document.getElementById("answerbox");

    if (value === "C") {
        answer.innerHTML = "";
    }

    else if (value === "<=") {
        answer.innerHTML = answer.innerHTML.slice(0, -1);
    }

    else if (value === "=") {
        try {
            answer.innerHTML = eval(answer.innerHTML);
        }
        catch {
            answer.innerHTML = "Error";
        }
    }

    else {
        if (answer.innerHTML === "Error") {
            answer.innerHTML = "";
        }

        answer.innerHTML += value;
    }

}
