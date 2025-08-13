let arr = [
    'Казак',
    'А роза упала на лапу Азора',
    'Do geese see God',
    'Madam, Im Adam'
]
let str = arr[3].toLowerCase().split(' ').join('').replace(/[,;]/g, "");
console.log(str);

function palindrom(){
    let start = 0
    let end = str.length - 1;
    while(start < end){
        if(str[start] != str[end]){ 
            return false
        } 
        start++
        end--
    } return true
}

console.log(str);

console.log(palindrom());

