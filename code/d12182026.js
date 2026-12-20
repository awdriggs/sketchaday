// currentScript is only set while this file first runs, so grab it at load time
//Cyril Stanley Smith
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

let tiles = [];

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  let numRows = 10;
  let numCols = 10;

  let cellHeight = height/numRows;
  let cellWidth = width/numCols;

  for(let i = 0; i < numRows; i++){
    let y = i * cellHeight
    for(let j = 0; j < numCols; j++){
      let x = j * cellWidth;
      let type = floor(random() * 2);
      // let type = 0;
      tiles.push({x, y, cellWidth, cellHeight, type, i, j})
    }
  }

  strokeWeight(20 * width/800);
  fill(0);

  // stroke(100);
}

function draw() {
  background(255);

  let reset = frameCount % 60 == 0;
  // let reset;

  for(let t of tiles){
    if(reset) t.type = floor(random() * 2);
    let invert = (t.i + t.j + t.type) % 2 == 1;
    let bg = invert ? 0 : 255;
    let fg = invert ? 255 : 0;

    noStroke();
    fill(bg);
    rect(t.x, t.y, t.cellWidth, t.cellHeight);

    fill(fg);
    stroke(0);
    if(t.type == 0){
      arc(t.x, t.y, t.cellWidth, t.cellHeight, 0, HALF_PI);
      arc(t.x + t.cellWidth, t.y + t.cellHeight, t.cellWidth, t.cellHeight, PI, PI + HALF_PI);
    } else {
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

