var userInput = prompt ("Enter a character")
var SaS = userInput.charCodeAt (0)

if (SaS >= 48 && SaS <= 57) {
    alert ("It is a number")
}

else if (SaS >= 65 && SaS <= 90) {
    alert ("It is an Uppercase letter")
}

else if (SaS >=97 && SaS <= 122){
    alert ("It is a Lowercase Letter")
}

else {
    alert("It is a Special Character")
}