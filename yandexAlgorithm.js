let arr = [
    'Казак',
    'А роза упала на лапу Азора',
    'Do geese see God',
    'Madam, Im Adam'
]
let Kazak = arr[3].toLowerCase().split(' ').join('').replace(/[,;]/g, "");
console.log(Kazak);

function palindrom(){
    let start = 0
    let end = Kazak.length - 1;
    while(start < end){
        if(Kazak[start] != Kazak[end]){ 
            return false
        } 
        start++
        end--
    } return true
}

console.log(Kazak);

console.log(palindrom());

