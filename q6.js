let S="ADDAAADDDDD";

let A=0;
let D=0;

for(let ch of S){
    if(ch==="A") A++;
    else D++;
}

if(A>D)
console.log("Aditya");

else if(D>A)
console.log("Danish");

else
console.log("Draw");