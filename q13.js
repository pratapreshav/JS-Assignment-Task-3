let S="Prepbytes";

let vowels=0;
let consonants=0;

for(let ch of S){

if("aeiouAEIOU".includes(ch))
vowels++;

else
consonants++;
}

console.log(vowels, consonants);