let S = "AbaDd";

let a = 0;
let d = 0;

for(let i=0;i<S.length;i++){
    if(S[i] === "A") a++;
    if(S[i] === "D") d++;
}

console.log([a,d]);