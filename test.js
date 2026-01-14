// 0 == false is true because == converts type before comparing
// 0 === false is false cuz === does NO type conversion
// null == undefined is trueee!! yes 
//  *null == 0 is false and null>0 is false
// null >= 0 is true 🤡 yahhhh..... bcoz < >
//      does type conversion but == doesnot in case of null and undefined only
// Don’t use comparisons >= > < <= with a variable which
//     may be null/undefined, unless you’re really sure 
//     of what you’re doing. If a variable can have these values,
//     check for them separately.

// 5 > 4   -->true 
// "apple" > "pineapple"  --> false
//"2" > "12"   --> false X this is true only unicode is compared since both are strings
// undefined == null   -->true 
// undefined === null  -->false
// null == "\n0\n"  -->true X this is false since == cant convert null so 0 and null become separate types making this statement false
// null === +"\n0\n"  -->false

// LOGICAL OPERATORS
// OR || AND && NOT ! Nullish Coalescing ??
// *OR || chooses the 1st Truthly value
/*let firstName = "";
let lastName = "";
let nickName = "SuperCoder";

alert( firstName || lastName || nickName ||
 "Anonymous"); // --> SuperCoder  
 // *AND && chooses the first Falsy value
 alert( firstName && lastName && nickName &&
 "Anonymous"); // --> ""    */
 
let username = prompt("Who's There?");
if (username==="admin"){
 let password = prompt("ENTER THE PASSWORD");
 if (password===" ")
 {
    alert("Cancelled");

 }
 else if(password==="TheMaster")
 {
    alert("Welcome!");
 }
 else {
    alert("wrong password");
 }

}
else if (username===" " || username === null)
{
    alert("Canceled");
}
else{
    alert("I Don't Know You");
}

// select weather
const select=document.querySelector("select");
const para=document.querySelector("p");

select.addEventListener("change", setWeather);

function setWeather() {
    const choice=select.value;

    if(choice === "sunny") {
para.textContent=
"It is nice and sunny outside today. Wear shorts! Go to the beach, or the park, and get an ice cream."
    }
    else if (choice === "rainy"){
  para.textContent=
  "Rain is falling outside; take a rain coat and an umbrella, and don't stay out for too long.";
  } 
  else if (choice === "snowing") {
    para.textContent =
      "The snow is coming down — it is freezing! Best to stay in with a cup of hot chocolate, or go build a snowman.";
  } 
  else if (choice === "overcast") {
    para.textContent =
      "It isn't raining, but the sky is grey and gloomy; it could turn any minute, so take a rain coat just in case.";
    }
    else{
        para.textContent = "";
    }
}