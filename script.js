let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

// empty string to store result
let string = "";

//to access all btn we took array
let arr = Array.from(buttons);
//for each works on arr.. we can also use call backfunction
//what will happen when we will click on button so eventliste,

arr.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
      //elv =inbuilt function
      string = eval(string);
      input.value = string;
    } else if (e.target.innerHTML == "AC") {
      string = "";
      input.value = string;
    } else if (e.target.innerHTML == "DEL") {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      string = string + e.target.innerHTML;
      input.value = string;
    }
  });
});
