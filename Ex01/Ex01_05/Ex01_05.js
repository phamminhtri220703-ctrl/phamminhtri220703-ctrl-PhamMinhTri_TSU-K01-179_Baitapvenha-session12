let a = Number(prompt("Nhập vào điểm kiểm tra hằng ngày của học sinh"))
let b = Number(prompt("Nhập vào điểm kiểm giữa kỳ tra của học sinh"))
let c = Number(prompt("Nhập vào điểm kiểm tra cuối kỳ của học sinh"))

let tongKet = (a + b * 2 + c * 3) / 6;

if (tongKet >= 9){
    alert("HỌC SINH XUẤT SẮC")
}else if(tongKet >= 8) {
    alert("HỌC SINH GIỎI")
}else if(tongKet >= 6.5){
    alert("HỌC SINH TIÊN TIẾN")
}else if(tongKet >= 5){
    alert("HỌC SINH TRUNG BÌNH")
}else{
    alert("HỌC SINH YẾU")
}

