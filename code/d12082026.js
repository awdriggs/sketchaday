// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');
let galaxies = [];
let numGalaxies = 5;
let rMin, rMax;
let density;
let bounds;
let hue;


function setup() {
  createCanvas(800, 800);

  fill(0);
  noStroke();
  colorMode(HSB);
  rectMode(CENTER);

  rMin = 10 * (width/800);
  rMax = 50 * (width/800);

  featurePoints = setPoints(50);
  cellSize = sqrt(width * height / featurePoints.length);
  density = (x, y) => {
    let minDist = Infinity;
    for (let p of featurePoints) {
      minDist = min(minDist, dist(x, y, p.x, p.y));
    }
    return constrain(minDist / (cellSize * 0.7), 0, 1);
  };

  // a function that takes determines if a point is within bounds within the poisson function.
  bounds = (x, y) => {
    let boundingCircleRadius = width * 0.5 * 0.8;
    let cX = width/2;
    let cY = height/2;

    if(dist(x, y, cX, cY) < boundingCircleRadius){
      return true;
    } else {
      return false;
    }
  }

  reset();
}

function draw() {
  // background((hue + 180) % 360, 100, 100);
  background(255);
  for(let g of galaxies){
    for(let p of g.pts){
      let radius = density(p.x, p.y);
      let d = lerp(rMin, rMax, radius) * 0.8;
      // fill(hue, 100, lerp(20, 100, radius));

      fill(g.hue, g.sat, 100);
      circle(p.x, p.y, d);
      // noFill();
      // stroke(0);
      // rect(p.x, p.y, d);
    }
  }

}

function reset() {
  galaxies = [];
  for(let i = 0; i < numGalaxies; i++){
    let galaxy = {};
    i == 0 ? galaxy.hue = 0 : galaxy.hue = random(360);
    galaxy.sat = random(100);
    galaxy.pts = poisson(width, height, [rMin, rMax], "points", 30, density, bounds);

    galaxies.push(galaxy);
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

function mouseMoved(){
  if(frameCount % 10 == 0){
    galaxies = shuffle(galaxies);
  }
}

function mousePressed(){
  reset();
}

function setPoints(numPoints){
  let pointsList = [];
  for(let i = 0; i < numPoints; i++){
    let x = random(0, width);
    let y = random(0, height);

    pointsList.push(createVector(x, y));
  }
  return pointsList;

}



