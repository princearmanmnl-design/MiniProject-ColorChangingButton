const greeting = document.getElementById("textcolor");
const textButton = document.querySelector(".changeTextBtn");
const BackgroundButton = document.querySelector(".changeColorBtn");

let num = 0;
const text = ["RED", "ORANGE", "YELLOW", "GREEN", "BLUE", "INDIGO", "VIOLET"]
const colors = ["red", "orange", "yellow", "green", "blue", "#4B0082", "#7f00ff"];



function change() {
    document.body.style.backgroundColor = colors[num];
    greeting.innerText = text[num];
    BackgroundButton.style.color = colors[num];
    num++;
    if( num >= colors.length){
        num=0;
    }
    if(num >= text.length){
    num = 0;
  }
}

BackgroundButton.addEventListener("click", change);
