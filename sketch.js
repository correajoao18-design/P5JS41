function setup() {
  createCanvas(400, 400);
}
let xJogador1 = 0;
let xJogador2 = 0;

function draw() {
  background("#54338F");
  textSize(40)
  text("💽",xJogador1,200)
  text("🤐",xJogador2,100)
  rect(350,0,10,400)
  xJogador1 = xJogador1 + random(5);
  xJogador2 = xJogador2 + random(5);
   if(xJogador1 >350) {
  text("Jogador 1 venceu pog",0,200)
  }
}