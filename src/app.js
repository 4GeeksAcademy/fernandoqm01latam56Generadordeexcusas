import "bootstrap";
import "./style.css";



window.onload = function () {
  //write your code here


  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

  function generarExcusa(array) {
    let index = Math.floor(Math.random() * array.length)
    return array[index]
  }
 let excusa = `${generarExcusa(who)} ${generarExcusa(action)} ${generarExcusa(what)} ${generarExcusa(when)}`
 console.log(excusa)
 document.getElementById("excuse").textContent = excusa

};
