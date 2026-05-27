let a = Number(prompt("Nhập vào số a"))
let b = Number(prompt("Nhập vào số b"))

if (b === 0){
    alert("Không thể chia cho không")
} else if ( a % b ===0){
    alert(a + "chia hết cho" + b)
} else{
    alert(a + "Không chia hết cho " + b)
}