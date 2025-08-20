import "bootstrap";
import "./style.css";



import "https://preview.redd.it/1umf8c47hyc71.jpg?auto=webp&s=54e7119a2fa2606750d30580bca6ec7cd8641a96";
import "./assets/img/4geeks.ico";


window.onload = function () {
  //write your code here

  console.log(any)
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

  function generadorexcusa(array) {
    let generarIndex = Math.floor(Math.random() * array.length);

    return array[generarIndex]
  }
  let excuse = `${generadorexcusa(who)} ${generadorexcusa(action)} ${generadorexcusa(what)} ${generadorexcusa(when)}`

  let excuseElemnt = document.querySelector("#excuse");
  excuseElemnt.innerHTML = excuse;
};
