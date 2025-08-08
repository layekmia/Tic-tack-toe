'use strict';
const body = document.querySelector('body');
const boxes = document.querySelectorAll('.gameBtn');
const messageContainer = document.querySelector('.msg-container');
const message = document.querySelector('.msg');
const resetBtn = document.querySelector('.reset');
const newGame = document.querySelector('.new-game');



// initialization variable
let turn = true;
let moveCount = 0;
// Draw function 
const gameDraw = ()=>{
   if(moveCount === 9){
      displayMsg("No one the winner In this match");
      body.style.backgroundColor = '#2c3e50'
   }
}
const gameReset = ()=>{
   // boxes.forEach(btn => btn.textContent = '', btn.disabled = false);
   for(let btn of boxes){
      btn.textContent = '';
      btn.disabled = false;
   }
   messageContainer.classList.add('hidden');
   body.classList.remove('wining-color');
   body.style.backgroundColor = '#5b83c2';
   moveCount = 0;
   
}

// Message container function
const displayMsg = (text)=>{
   message.textContent = text;
   messageContainer.classList.remove('hidden');
   for(let i of boxes){
      i.disabled = true;
   }
}

// Wining function;
const checkWinner = ()=>{
   const winPatterns = [
      [0, 1, 2],
      [0, 3, 6],
      [0, 4, 8],
      [1, 4, 7],
      [2, 5, 8], 
      [2, 4, 6], 
      [3, 4, 5],
      [6, 7, 8],
   ];
   for(let pattern of winPatterns){
      const [a, b, c] = pattern;
      const posi1 = boxes[a].textContent;
      const posi2 = boxes[b].textContent;
      const posi3 = boxes[c].textContent;
      if(posi1 != '' && posi2 != '' && posi3 !== ''){
         if(posi1 === posi2 && posi2 === posi3){
           displayMsg(`Congratulation, Winner is Position ${posi1}`);
           body.classList.add('wining-color');
         }
      }
   }
}
boxes.forEach(button =>{
   button.addEventListener('click', ()=>{
      if(turn){
         button.textContent = "O";
         turn = false;
      }else{
         button.textContent = "X"
         turn = true;
      }
      button.disabled = true;
      moveCount++;
      if(!checkWinner()){
         gameDraw()
      }
      console.log(moveCount)
   })
})

// New game and reset game
resetBtn.addEventListener('click', gameReset);
newGame.addEventListener('click', gameReset)