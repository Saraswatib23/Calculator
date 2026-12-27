const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");
const clear = document.getElementById("clear");
const equal = document.getElementById("equal");
const deleteBtn = document.getElementById("delete");

buttons.forEach(button => {
    button.addEventListener("click", function() {

        if (
            button.id != "clear" &&
            button.id != "equal" &&
            button.id != "delete" 
        ) {
            if (button.id === "divide"){
                display.value += "/";
            }
            else if (button.id === "multiply"){
                display.value += "*";
            }
            else {
                display.value += button.innerText;
            }
        }
    });
});

clear.addEventListener("click", function(){
    display.value = "";
});

deleteBtn.addEventListener("click",function(){
    display.value = display.value.slice(0,-1);
});

equal.addEventListener("click", function(){
    try {
    display.value = Function('"use strict"; return(' + display.value + ')')();

     
    }
    catch {
        display.value = "Error";
    }
});

document.addEventListener("keydown", function(event){
    if (
        (event.key >= "0" && event.key <= "9") ||
        ["+","-","*","/","."].includes(event.key)
    ){
        display.value += event.key;
    }
    else if ( event.key === "Backspace"){
        display.value = display.value.slice(0,-1);

    }
    else if (event.key === "Escape" || event.key === "Delete"){
        display.value = "";
    } else if (event.key === "Enter"){
        equal.click();
    }
});
