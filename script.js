console.log("Script Started");

//var to track current number
let currentNum = 1;
let level = 1;

function start() {
    startLevel1();
}

function startLevel1(){
    level = 1;
    currentNum =1;
    setTimeout(createCircle, 500, 1);
    setTimeout(createCircle, 1000, 2);
    setTimeout(createCircle, 1500, 3);
}

function startLevel2(){
    level = 2;
    currentNum =1;
    setTimeout(createCircle, 500, 1);
    setTimeout(createCircle, 1000, 2);
    setTimeout(createCircle, 1500, 3);
    setTimeout(createCircle, 2000, 4);
    setTimeout(createCircle, 2500, 5);
}

function createCircle(num) {

    let circle = document.createElement("div");

    circle.innerText = num;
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

    // make it click
    circle.addEventListener("click", checkForRemove);
}

function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}

function getRandomY() {
    let randY = Math.random() * (window.innerHeight - 100);
    return randY;
}

function checkForRemove(event){
     let circle = event.target;
    console.log(circle.innerText);
    if (circle.innerText == currentNum){
        circle.remove();
        currentNum++;
        if (currentNum == 4 && level == 1) {
            startLevel2();
        }
        else if ( currentNum == 6 && level == 2){
            startLevel3();
        }
    }
}