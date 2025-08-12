let imgbox = document.getElementById("imgbox")
let qrimg = document.getElementById("qrimg")
let input = document.getElementById("input")
let qrcode = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="
function Generate(){
    if(input.value.length > 0){
qrimg.src = qrcode + input.value;
imgbox.classList.add("show-img")
    }else{
        input.classList.add("error")
        setTimeout(()=>{
input.classList.remove("error")
        },1000)
    }
}