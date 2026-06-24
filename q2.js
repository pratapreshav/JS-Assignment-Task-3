let S = "prepbytes";

let obj = {};

for(let ch of S){
    obj[ch]=(obj[ch]||0)+1;
}

let result="";

for(let key in obj){
    if(obj[key]>1){
        result += key + obj[key];
    }
}

console.log(result);