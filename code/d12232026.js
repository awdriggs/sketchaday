// currentScript is only set while this file first runs, so grab it at load time
//Cyril Stanley Smith
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

let layers = [];
let counter = 0;

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  let numLayers = 3;


  for(let h = 0; h < numLayers; h++){
    // let numRows = 15 * (h+1);
    // let numCols = 15 * (h+1);
    let numRows = 15;
    let numCols = 15;

    let cellHeight = ceil(height/numRows);
    let cellWidth = ceil(width/numCols);

    // let offset = (h * cellWidth/2) % cellWidth;
    let offsetX = floor(random(cellWidth * 2))
    let extraX = ceil(offsetX / cellWidth);
    let offsetY = floor(random(cellHeight * 2))
    let extraY = ceil(offsetY / cellHeight);
    let c = color(random(255), random(255), random(255));
    let tiles = [];
    for(let i = -extraY; i < numRows; i++){
      let y = i * cellHeight + offsetY
      for(let j = -extraX; j < numCols; j++){
        let x = j * cellWidth + offsetX;
        let type = floor(random() * 2);
        // let type = 0;
        tiles.push({x, y, cellWidth, cellHeight, type, i, j})
      }
    }

    let g = createGraphics(width, height);
    let l = {tiles, c, g};
    renderLayer(l);
    layers.push(l);
  }
}

function draw() {
  background(255);

  let reset = frameCount % 30 == 0;
  // let reset;

  if(reset){
    counter++
    let layer = layers[counter % layers.length];
    for(let t of layer.tiles){
      t.type = floor(random() * 2);
    }
    renderLayer(layer);
  }

  // multiply so white stays white and overlaps mix like inks
  blendMode(MULTIPLY);
  for(let l of layers){
    image(l.g, 0, 0);
  }
  blendMode(BLEND);
}

function renderLayer(l){
  let g = l.g;
  g.clear();
  g.noStroke();
  g.fill(l.c);

  for(let t of l.tiles){
    // let invert = (t.i + t.j + t.type) % 2 == 1;
    let invert = (t.i + t.j + t.type) % 2 != 0;

    // inverted tiles are the band: fill the cell, then erase the pies out of it
    if(invert){
      g.rect(t.x, t.y, t.cellWidth, t.cellHeight);
      g.erase();
    }

    if(t.type == 0){
      g.arc(t.x, t.y, t.cellWidth, t.cellHeight, 0, HALF_PI);
      g.arc(t.x + t.cellWidth, t.y + t.cellHeight, t.cellWidth, t.cellHeight, PI, PI + HALF_PI);
    } else {
      g.arc(t.x, t.y + t.cellHeight, t.cellWidth, t.cellHeight, PI + HALF_PI, 0);
      g.arc(t.x + t.cellWidth, t.y, t.cellWidth, t.cellHeight, HALF_PI, PI);
    }

    g.noErase();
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

