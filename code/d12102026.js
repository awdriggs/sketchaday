// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

let bouncers = [];
let center, boundryRadius, numBouncers;

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  center = createVector(width/2, height/2);
  boundryRadius = width * 0.45;
  let d = 26 * (width/800);

  numBouncers = 100;

  // test = new Mover(width/2, height/2, 10);
  for(let i = 0; i < numBouncers; i++){
    let p = p5.Vector.random2D().mult(sqrt(random()) * (boundryRadius - d/2));
    bouncers.push(new Mover(center.x + p.x, center.y + p.y, d));
  }

  fill(0);
}

function draw() {
  background(255);

  // circle(width/2, height/2, 0.9 * width);
  for(let b of bouncers){
    b.update();
  }

  for(let i = 0; i < bouncers.length; i++){
    for(let j = i + 1; j < bouncers.length; j++){
      bouncers[i].collide(bouncers[j]);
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

class Mover {
  constructor(sx, sy, d){
    this.loc = createVector(sx, sy);
    this.diameter = d;
    this.velocity = p5.Vector.random2D().mult(random(0.5, 3))
    this.mass = d * d; //remove pi since you can just compare the ratio.
    // this.fill = color(random(255), random(255), random(255));
  }

  update(){
    this.move();
    this.bounce();
    this.draw();
  }

  draw(){
    // fill(this.fill);
    circle(this.loc.x, this.loc.y, this.diameter);
  }

  move(){
    this.loc.add(this.velocity);
  }

  bounce(){
    // 1. Detect: dist > R - r
    let d = this.loc.dist(center);
    if(d > boundryRadius - this.diameter/2){
      // 2. Normal: n = (loc - center).normalize()
      let normal = p5.Vector.sub(this.loc, center).normalize();
      // 3. Reflect: v = v - 2(v·n)n
      let vn = this.velocity.dot(normal);
      this.velocity.sub(p5.Vector.mult(normal, 2 * vn));
      // 4. Correct: loc = center + n(R - r)
      this.loc = p5.Vector.add(center, p5.Vector.mult(normal, boundryRadius - this.diameter / 2));
    }
  }

  collide(other){
    if(this.loc.dist(other.loc) < this.diameter/2 + other.diameter/2){
      // 1. Find the along-normal speeds: v1 = a.velocity.dot(n) and v2 = b.velocity.dot(n).
      let n  = p5.Vector.sub(this.loc, other.loc).normalize();
      let v1 = this.velocity.dot(n);
      let v2 = other.velocity.dot(n);

      if(v1 - v2 <= 0){
        // 2. Put them into the formula to get v1' and v2'.
        //v1' = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2)
        let v1Prime = ((this.mass - other.mass) * v1 + 2 * other.mass * v2) / (this.mass + other.mass);
        //v2' = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2)
        let v2Prime = ((other.mass - this.mass) * v2 + 2 * this.mass * v1) / (this.mass + other.mass);
        // 3. Change only the along-normal part of each velocity: add n * (v1' - v1) to a.velocity and n * (v2' - v2) to b.velocity. The part along the surface stays the same, just
        this.velocity.add(p5.Vector.mult(n, v1Prime - v1));
        other.velocity.add(p5.Vector.mult(n, v2Prime - v2));
      }
    }   
  }
}

