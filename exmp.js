
var fib = (n) => {
    if(n==0 || n==1){
        return n;
    }
    return fib(n-1) + fib(n-2);
}
let result = "Fibonacci Series: ";
const n = prompt("Enter the Number: ")
for(var i=0;i<n;i++){
    result += fib(i) + "&nbsp;&nbsp;&nbsp;"
}

document.getElementsByClassName("num")[0].innerHTML = result;