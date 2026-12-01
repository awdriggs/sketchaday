// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');
let stack = [];
let bgColor;
let nextReset = 0;

function setup() {
  createCanvas(800, 800);
  // colorMode(HSB);
  // createCanvas(windowWidth, windowHeight);

  reset();

  // strokeWeight(10 * width/800);
  // strokeCap(SQUARE);
}

function reset(){
  nextReset = frameCount + 30 + floor(random() * 60);

  let hue = random(360);

  // bgColor = color(hue, random(20, 100), random(30, 100));
  // bgColor = color(random(255), random(255), random(255));
  bgColor = 255;

  stack.forEach(g => g.remove())

  stack = [];

  let numCols = 10;
  let numRows = 5;
  let cellWidth = width/numCols;
  let cellHeight = height/numRows;

  let numGrids = 5;

  for(let g = 0; g < numGrids; g++){

    let graphics = createGraphics(width, height);
    graphics.colorMode(HSB);
    graphics.strokeWeight(cellWidth * 0.1);
    // graphics.stroke(hue, random(20, 100), random(30, 100));
    // graphics.stroke(random(255), random(255), random(255))
    graphics.stroke(0);
    graphics.strokeCap(PROJECT);

    let offsetX = g * cellWidth * 0.2;
    let offsetY = (g % 2) * cellHeight * 0.2;

    for(let i = -2; i < numRows + 2; i++){
      for(let j = -2; j < numCols + 2; j++){
        if((i + j) % 2 != 0){
          let x = j * cellWidth + cellWidth/2 + offsetX; //middle
          let y = i * cellHeight + cellHeight/2 + offsetY; //middle

          if(random() > 0.5){
            graphics.line(x, y - cellHeight , x, y + cellHeight)
          } else {

            graphics.line(x - cellWidth, y, x + cellWidth, y)
          }
        }
      }
    }

    stack.push(graphics);
  }

}


function draw() {
  background(bgColor);

  for(let g of stack){
    tint(255, 200);
    image(g, 0, 0);
  }

  if(frameCount >= nextReset){
    reset();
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

