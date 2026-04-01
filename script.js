console.log("Script Started");

function start() {
    console.log("clcik");
    createCircle();
}

function createCircle() {

    let circle = document.createElement("div");

    circle.innerText = "1";
    circle.style.backgroundColor = "Black";
    circle.style.color = "White";
    circle.style.border = "5px solid gray";
    circle.style.height = "80px";
    circle.style.width = "80px";
    circle.style.borderRadius = "1000000px";
    circle.style.textAlign = "center";
    circle.style.alignContent = "center";
    circle.style.fontSize = "30px";
    circle.style.position = "absolute";
    circle.style.left = getRandomX() + "px";
    circle.style.top = getRandomY() + "px";


    document.body.appendChild(circle);
}

function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}

function getRandomY() {
    let randY = Math.random() * (window.innerWidth - 100);
    return randY;
}