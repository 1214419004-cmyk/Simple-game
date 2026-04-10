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
    setTimeout(createCircle, 150, 1);
    setTimeout(createCircle, 400, 2);
    setTimeout(createCircle, 650, 3);
}

function startLevel2(){
    level = 2;
    currentNum =1;
    setTimeout(createCircle, 150, 1);
    setTimeout(createCircle, 400, 2);
    setTimeout(createCircle, 650, 3);
    setTimeout(createCircle, 900, 4);
    setTimeout(createCircle, 1150, 5);
}

function startLevel3(){
    level = 3;
    currentNum = 1;
    setTimeout(createCircle, 0, 1);
    setTimeout(createCircle, 500, 2);
    setTimeout(createCircle, 1000, 3);
    setTimeout(createCircle, 1500, 4);
    setTimeout(createCircle, 2000, 5);
    setTimeout(createCircle, 2500, 6);
    setTimeout(createCircle, 3000, 7);
    setTimeout(createCircle, 3500, 8);
    setTimeout(createCircle, 4000, 9);
    setTimeout(createCircle, 4500, 10);
    setTimeout(createCircle, 5000, 11);
    setTimeout(createCircle, 5500, 12);
    setTimeout(createCircle, 6000, 13);
    setTimeout(createCircle, 6500, 14);
    setTimeout(createCircle, 7000, 15);
    setTimeout(createCircle, 7500, 16);
    setTimeout(createCircle, 8000, 17);
    setTimeout(createCircle, 8500, 18);
    setTimeout(createCircle, 9000, 19);
    setTimeout(createCircle, 9500, 20);
}

function createCircle(num) {

    let circle = document.createElement("div");

    circle.style.cursor = "pointer";
    circle.style.userSelect = "None";
    circle.innerText = num;
    circle.style.backgroundColor = "Black";
    circle.style.color = "Black";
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