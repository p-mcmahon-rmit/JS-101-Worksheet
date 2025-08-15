let firstSection = document.getElementById("keyterms");
console.log(firstSection);

let isWhite = true;

function colourToggle(){
  //console.log("toggle");
  if(isWhite){
    firstSection.style.backgroundColor = "red";
    isWhite = false;
  } else {
    console.log("state is red");
    firstSection.style.backgroundColor = "white";
    isWhite = true;
  }
}

function changeBGColour(bgColour){
  console.log("i'm clicked");
  firstSection.style.backgroundColor = bgColour;
  firstSection.style.color = "white";
}

//setTimeout(changeBGColour, 1000);