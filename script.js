function playSurprise(){
  document.getElementById("song").play();
  launchConfetti();
}

function launchConfetti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let pieces = [];
  for (let i=0;i<200;i++){
    pieces.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height-canvas.height,
      w: 10,
      h: 10,
      color: `hsl(${Math.random()*360},100%,50%)`,
      speed: Math.random()+1
    });
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p=>{
      ctx.fillStyle=p.color;
      ctx.fillRect(p.x,p.y,p.w,p.h);
    });
    update();
    requestAnimationFrame(draw);
  }
  function update(){
    pieces.forEach(p=>{
      p.y+=p.speed;
      if(p.y>canvas.height){
        p.y=-10;
        p.x=Math.random()*canvas.width;
      }
    });
  }
  draw();
}