let past = [];      // previous states
let present = "";   // current  state
let future = [];    // redo states


const textArea = document.getElementById("textInput");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const bigUndoBtn = document.getElementById("bigUndoBtn");



function updateButtons(){

    undoBtn.disabled = past.length === 0;

    redoBtn.disabled = future.length === 0;

}


textArea.addEventListener("input", () => {

    const newText = textArea.value;

    past.push(present);

    present = newText;

    future = [];

    updateButtons();

});


undoBtn.addEventListener("click", () => {

    if(past.length === 0) return;

    future.push(present);

    present = past.pop();

    textArea.value = present;

    updateButtons();

});


redoBtn.addEventListener("click", () => {

    if(future.length === 0) return;

    past.push(present);

    present = future.pop();

    textArea.value = present;

    updateButtons();

});


bigUndoBtn.addEventListener("click", () => {

    let text = textArea.value.trim();

    if(text.length === 0) return;

    past.push(present);

    let words = text.split(" ");
    words.pop();

    let newText = words.join(" ");

    present = newText;

    textArea.value = newText;

    future = [];

    updateButtons();

});

updateButtons();