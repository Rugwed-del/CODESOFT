const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const clearBtn = document.getElementById("clear");
const equalBtn = document.getElementById("equal");

// Number & operator buttons
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    if(value){
      display.value += value;
    }
  });
});

// Clear button
clearBtn.addEventListener("click", () => {
  display.value = "";
});

// Equal button
equalBtn.addEventListener("click", () => {
  try{
    display.value = eval(display.value);
  }catch{
    display.value = "Error";
  }
});



