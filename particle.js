class particle {

  constructor(posX, posY, diam){

    this.x = posX;
    this.y = posY;
    this.d = diam;


    this.nPos1 = random(-1000,1000); 
    this.nPos2 = random(-1000,1000);

  }


  displayB(a){

    this.r = random(0,50);
    this.g = random(130,230);
    this.b = random(200,255);
    stroke('white');
    strokeWeight(1);
    fill(this.r,this.g,this.b,a);  
    circle(this.x, this.y, this.d);

  }
    displayG(a){

    this.r = random(0,50);
    this.g = random(200,230);
    this.b = random(100,180);
    stroke('white');
    strokeWeight(1);
    fill(this.r,this.g,this.b,a);  
    circle(this.x, this.y, this.d);

  }

  updateX(){
    let nSpeed = 0.005;

    let xNoise = noise(this.nPos1 += nSpeed);


    let xMove = map(xNoise, 0, 1, 0 , width);


    this.x = xMove;


    
  }

    updateY(){
    let nSpeed = 0.005;


    let yNoise = noise(this.nPos2 += nSpeed);


    let yMove = map(yNoise, 0, 1, 0 , height);


    this.y = yMove;

    
  }
}