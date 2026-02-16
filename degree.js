// const textbox=document.getElementById("textbox");
// const tofarhanite=document.getElementById("tofarhanite");
// const tocelcious=document.getElementById("tocelcious");
// const result=document.getElementById("result");
// // const textbox=document.getElementById(textbox);
// let temp;


// function convert(){

// if(tofarhanite.checked)
// {
//     temp=Number(textbox.value);
//     temp=temp*9/5+32;
//     result.textContent=temp+" F"

// }


//     else if(tocelcious.checked)
// {
//     temp=Number(textbox.value);
//     temp=(temp-32)*(5/9);
//     result.textContent=temp+"C"

// }

//         else{
//           result.textContent="Select the unit"
//         }

// }
function convert() {
    const value = parseFloat(document.getElementById("textbox").value);
    const toF = document.getElementById("tofahrenheit").checked;
    const toC = document.getElementById("tocelsius").checked;
    let result = "";

    if (isNaN(value)) {
        result = "Please enter a valid number";
    } else if (toF) {
        result = `${value}°C = ${(value * 9/5 + 32).toFixed(2)}°F`;
    } else if (toC) {
        result = `${value}°F = ${((value - 32) * 5/9).toFixed(2)}°C`;
    } else {
        result = "Please select a conversion type";
    }

    document.getElementById("result").innerText = result;
}
