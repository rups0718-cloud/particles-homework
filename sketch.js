let particlesX = [];
let particlesY = [];

let numParticles;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  numParticles = 50;
  for (let i = 0; i < numParticles; i++){
    particlesX.push(new particle(random(width/2), random(height),random(10,30)));
  }
  for (let i = 0; i < numParticles; i++){
    particlesY.push(new particle(random(width), random(height/2),random(10,30)));
  }

}

function draw() {
background(0,0,0,10);

for (let i = 0; i < numParticles; i++){
  particlesX[i].updateX();
  particlesX[i].displayB(50);
}
for (let i = 0; i < numParticles; i++){
  particlesY[i].updateY();
  particlesY[i].displayG(50);
}
}
