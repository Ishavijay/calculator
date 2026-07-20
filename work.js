function add(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);
    let ans=num1+num2;
    document.getElementById("result").innerHTML="result =" + ans;
}
function subtract(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);

    let ans=num1-num2;
    document.getElementById("result").innerHTML="result =" + ans;
}
function multiply(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);

    let ans=num1*num2;
    document.getElementById("result").innerHTML="result =" + ans;
}
function divide(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);
    if (num2!=0){
        let ans=num1/num2;
        document.getElementById("result").innerHTML="result =" + ans;
    }
    else{
        print("cannot be divided");
        document.getElementById("result").innerHTML="Cannot be divided";
    }   
    
}

