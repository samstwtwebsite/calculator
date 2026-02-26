const numbers = document.querySelectorAll('.operator');
const currentTime = document.querySelector('#time');
const input = document.querySelector('#input');
const clear = document.getElementById('clear');
const answer = document.querySelector('.equals');

//making the clicked number appear in the input
numbers.forEach(number => {
    number.addEventListener('click', ()=> {
        input.value += number.innerText;
    })
})

//when the AC button is clicked the input is cleared
clear.addEventListener('click', () => {
    input.value = " ";
})

//the function for the equals to display the answer
answer.addEventListener('click', () => {
     input.value = eval(input.value);
})

//making the time change after every 1 second => 1000millisecond
setInterval(() => {
    currentTime.innerText = new Date().toLocaleTimeString()},1000
)

//assigning the backspace button to delete the last character in the input
const backspace = document.getElementById('backspace');
//event listener for the backspace button to delete the last character in the input
backspace.addEventListener('click', () => {
    input.value = input.value.slice(0, -1);//assingning the input value to a sliced version of itself that removes the last character
})