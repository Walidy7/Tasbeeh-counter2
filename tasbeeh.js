let target = document.getElementById("target")
let error = document.getElementById("error")
let number =document.getElementById("number")
let add =document.getElementById("add")
let reset =document.getElementById("reset")
let done =document.getElementById("done")

let count = 0

add.onclick = function (){
    let targets = target.value;
    if (targets <=0 ){
        error.innerText="enter a valid number";
        return;
    }
    error.innerText=""

    count = count + 1
    number.innerText=count
    if (count == targets){
        done.innerText="you reached you target"
        history.push(targets)
    }
}

reset.onclick= function (){
    count = 0
    number.innerText=0
    done.innerText=""
}



