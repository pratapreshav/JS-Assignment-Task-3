let S="naman";

let rev="";

for(let i=S.length-1;i>=0;i--){
    rev+=S[i];
}

if(S===rev)
console.log("True");

else
console.log("False");