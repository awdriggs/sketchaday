// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');
let pts = [];
let rMin, rMax; 
let density;
let hue;

function setup() {
  createCanvas(800, 800);

  fill(0);
  noStroke();
  // colorMode(HSB);

  rMin = 10 * (width/800);
  rMax = 50 * (width/800);
  density = (x, y) => noise(x*0.005, y*0.005, frameCount*0.002);

  reset();
}

function draw() {
  // background((hue + 180) % 360, 100, 100);
  // background(255, 2);
  background(255, 5);
  for(let p of pts){
    let radius = density(p.x, p.y);
    let d = lerp(rMin, rMax, radius) * 0.8;
    // fill(hue, 100, lerp(20, 100, radius)); 
    // fill(hue, 100, 100); 
    circle(p.x, p.y, d);
  }

  if(frameCount % 10 == 0){
    reset();
  }
}

function reset() {
  // fill(random(255), random(255), random(255));
  hue = random(360);
  // noiseSeed(random(1000));
  pts = poisson(width, height, [rMin, rMax], "points", 30, density);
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

