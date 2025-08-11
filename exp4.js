let a = parseFloat(prompt("Enter 1st value"));
let b = parseFloat(prompt("Enter 2nd value"));
let c = parseInt(prompt("Enter your choice of operation (1--> +, 2 --> -, 3 --> *, 4 --> /)"));

 switch (c) {
    case 1:
        console.log(a+b)
        break
    case 2:
        console.log(a-b)
        break
    case 3:
        console.log(a*b)
        break
    case 4:
        if(b==0){
            console.log("Error! Division by zero is not allowed")
        }
        console.log(a/b)
        break
    default:
        break;
 }