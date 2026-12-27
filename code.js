let words = []
let answer = "";

async function initialize(){
    const response = await fetch('words.txt');

    const data = await response.text();

    words = data.split(/\r?\n/)

    const randomIndex = Math.floor(Math.random()*words.length);

    // console.log(words)
    answer = words[randomIndex].toUpperCase(); 
}


async function startGame() {
    try {
        await initialize();
        // set up input listeners or start the game here
    } catch (error) {
        console.error(error);
    }
}

startGame();   

const boxes = document.getElementById("boxes");
const submit = document.getElementById("submit");
const cleanWord = '';

const keyBoard = document.getElementById("keyboard")
const firstRow = document.getElementById("firstRow")
const secondRow = document.getElementById("secondRow")
const thirdRow = document.getElementById("thirdRow")
let color = [-1 , -1 , -1 , -1 , -1]

for(i=1 ; i<=6 ; i++){
    for(j=1 ; j<=5 ; j++){
        const cell = document.createElement("div");
        cell.id =  `${i}.${j}`;

        cell.classList.add("grid");
        boxes.appendChild(cell);
    }
}

let rowIdx = 1;
let colIdx = 1;

function inputAlphabet(word){
    if(colIdx <= 5){
        document.getElementById(`${rowIdx}.${colIdx++}`).textContent = word.toUpperCase();
    }   
}

function submitButton(){
    if(colIdx === 6){
        rowIdx++
        colIdx = 1;
        submit.click()

        submit.classList.add("press");
        setTimeout(() => submit.classList.remove("press") , 150);
        check();
    }
}

function isAlphabet(input){
    return /^[A-Z]+$/.test(input.toUpperCase()) && input.length == 1;
}

function backspaceButton(){
    if( colIdx > 1){
        colIdx--;
        document.getElementById(`${rowIdx}.${colIdx}`).textContent = cleanWord;
    }
}

document.addEventListener("keydown" , (event) => takeInput(event));

let isEnabled = true;
function takeInput(event){

    if( !isEnabled){
        return ;
    }
    if( event.key === 'Enter'){
        submitButton();

    } else if(isAlphabet(event.key)){
        inputAlphabet(event.key);

    } else if( event.key === 'Backspace'){
        backspaceButton();

    }

}

function greenLetter(boxId){
    const currCell = document.getElementById(`${boxId}`);
    currCell.style.backgroundColor = '#46ff0e';
}

function yellowLetter(boxId){
    const currCell = document.getElementById(boxId);
    currCell.style.backgroundColor = '#fffb24';
}

function greyLetter(boxId){
    const currCell = document.getElementById(boxId);
    currCell.style.backgroundColor = '#99a1a7';
}

function check(){
    let currWord = "";
    for(let i=1 ; i<=5 ; i++){
        currWord += document.getElementById(`${rowIdx-1}.${i}`).textContent;
    }

    for(let i=0 ; i<5 ; i++){
        if( currWord.charAt(i) === answer.charAt(i)){
            color[i] = 1
            let currKey = currWord.charAt(i)
            let currKeyId = keyMap[currKey]
            greenLetter(currKeyId)
        }
    }

    for(let i=0 ; i<5 ; i++){
        if( color[i] === 1) continue;
        for(let j=0 ; j<5 ; j++){

            if( color[j] === 1) continue;

            if( currWord.charAt(i) === answer.charAt(j)){
                color[i] = 0;
                let currKey = currWord.charAt(i);
                let bg = document.getElementById(keyMap[currKey]).style.backgroundColor;

                if(bg !== 'rgb(70, 255, 14)' ){
                    console.log(bg)
                    yellowLetter(keyMap[currKey]);
                } 

            } else {
                let currKey = currWord.charAt(i);
                let bg = document.getElementById(keyMap[currKey]).style.backgroundColor;

                if(bg !== 'rgb(70, 255, 14)' && bg !== 'rgb(255, 251, 36)'){
                    greyLetter(keyMap[currKey]);
                } 
            }
        }
        
    }

    
    let wordGuess = 0;

    for( let i=0 ; i<5 ; i++){
        const boxId = `${rowIdx-1}.${i+1}`
        if(color[i] === 1){
            wordGuess++;
            greenLetter(boxId);
        } else if( color[i] === 0){
            yellowLetter(boxId);
        } else {
            greyLetter(boxId);
        }

        color[i] = -1;
        
    }

    if(wordGuess == 5 || rowIdx == 7){
        submit.textContent = answer;
        submit.style.color = "black";
        isEnabled = false;
        submit.style.fontSize = "1.5em"
    }
    
}


const fr = "QWERTYUIOP"
const sr = "ASDFGHJKL"
const tr = "ZXCVBNM"

const keyMap = {}

for(let j=1 ; j<=10 ; j++){
    const cell = document.createElement("div");
    cell.id =  `key1.${j}`;
    cell.classList.add("board");
    cell.textContent = fr[j-1];

    firstRow.appendChild(cell);
    keyMap[fr[j-1]] = `key1.${j}`
}

for(let j=1 ; j<=9 ; j++){
    const cell = document.createElement("div");
    cell.id =  `key2.${j}`;
    cell.classList.add("board");

    cell.textContent = sr[j-1];
    secondRow.appendChild(cell);
    keyMap[sr[j-1]] = `key2.${j}`
}

for(let j=1 ; j<=7 ; j++){
    const cell = document.createElement("div");
    cell.id =  `key3.${j}`;
    cell.classList.add("board");

    cell.textContent = tr[j-1];
    thirdRow.appendChild(cell);
    keyMap[tr[j-1]] = `key3.${j}`
}


