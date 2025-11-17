function reverseString(str) {
    return str.split('').reverse().join('');
}

function decToBin() {
    const desimal = document.getElementById("desimal")
    const hasil = document.getElementById("hasil")
    let num = desimal.value
    let biner = ""
    for (i = num; i > 0; i = Math.floor(i / 2)) {
        if (i % 2 == 0) {
            biner += "0"
        } else {
            biner += "1"
        }
    }
    hasil.innerText = reverseString(biner)
}


function binToDec(){
    const biner = document.getElementById("biner").value.toString()
    const hasil = document.getElementById("hasil")
    let dec = 0;
    
    for(i=0; i<biner.length ; i++){
        let index = biner.length-1-i
        if(biner[index] == "1"){
            dec += Math.pow(2, i)
        }else{
            dec += 0
        }
    }
    
    hasil.innerText = dec
}

// Kurang menantang!!

// function binToDec() {
//     const biner = document.getElementById("biner").value;
//     document.getElementById("hasil").innerText = parseInt(biner, 2);
// }

// function decToBin() {
//     const dec = document.getElementById("desimal").value.toString(2);
//     document.getElementById("hasil").innerText = dec
// }