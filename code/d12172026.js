// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

let tiles = [];

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  let numRows = 5;
  let numCols = 5;

  let cellHeight = height/numRows;
  let cellWidth = width/numCols;

  for(let i = 0; i < numRows; i++){
    let y = i * cellHeight
    for(let j = 0; j < numCols; j++){
      let x = j * cellWidth;
      let type = floor(random() * 2);
      // let type = 0;
      tiles.push({x, y, cellWidth, cellHeight, type});
    }
  }

  strokeWeight(20 * width/800);
  fill(0);
}

function draw() {
  background(255);
  
  let reset = frameCount % 60 == 0;
  // let reset;

  for(let t of tiles){
    reset ? t.type = floor(random() * 2) : null ;

    if(t.type == 0){
      arc(t.x, t.y, t.cellWidth, t.cellHeight, 0, HALF_PI);
      arc(t.x + t.cellWidth, t.y + t.cellHeight, t.cellWidth, t.cellHeight, PI, PI + HALF_PI);
    } else if(t.type == 1){
      arc(t.x, t.y + t.cellHeight, t.cellWidth, t.cellHeight, PI + HALF_PI, 0);
      arc(t.x + t.cellWidth, t.y, t.cellWidth, t.cellHeight, HALF_PI, PI);
    } 
  }
   
}

// function windowResized() {
//   resizeCanvas(windowWidth, windowHeight);
// }

function keyPressed(){
  if(key == "g"){
    saveGif(SKETCH_NAME, floor(random(3, 8)));
  } else if(key == "p"){
    saveCanvas(SKETCH_NAME, "jpg");
  }
}

