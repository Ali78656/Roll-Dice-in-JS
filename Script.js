// let x=9;
// let y=2;
// let z=3;

// z= Math.round(x);
// z=Math.floor(x);
// z = Math.ceil(x);
// z=  Math.trunc(x);
// z= Math.pow(x,y);
// z= Math.sqrt(x);
// z= Math.log(x);
// z= Math.sin(x);
// z = Math.cos(x);
// z= Math.abs(x);
// z= Math.sign(x);
// z= Math.max(x,y,z);
// z= Math.min(x,y,z);
// console.log(z);

// let randomNum = Math.round(Math.random() * 5);
// console.log(randomNum);

//  Genrate numbers in specific range
// let min=10;
// let max=20;
// let randomNum = Math.floor(Math.random() * (max-min))+min;
// console.log(randomNum);

let Button = document.querySelector(".b");
let score = document.querySelector(".value");

let min = 0;
let max = 6;
const dice = () => {
  let randomNum = Math.floor(Math.random() * (max - min) + min) + 1;
  score.innerHTML =   randomNum;
  // score.classList.remove(".value");

};

Button.addEventListener("click", dice);
