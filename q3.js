let S="Prepbytes";

let count=0;

for(let ch of S){
    if("aeiouAEIOU".includes(ch)){
        count++;
    }
}

console.log(count);