var imgs = Array.from( document.querySelectorAll(".img-item"))
var imgIndex
for (var i = 0 ; i < imgs.length ; i++) {
    imgs[i].addEventListener('click',function(e){
        var imgSrc = e.target.getAttribute("src")
        imgIndex = imgs.indexOf(e.target);
        document.querySelector("#pop-up").style.display = "flex"
        document.querySelector("#pop-up-cont").style.backgroundImage = `url(${imgSrc})`
    })
    

document.querySelector("#close").addEventListener('click' , close)
function close (){
    document.querySelector("#pop-up").style.display = "none"
}

}
document.querySelector("#next").addEventListener('click' , next )
function next(){
    imgIndex++
    if (imgIndex == imgs.length) {
        imgIndex = 0
    }
    // console.log(imgIndex);
     var imgSrc = imgs[imgIndex].getAttribute("src")
     document.querySelector("#pop-up-cont").style.backgroundImage = `url(${imgSrc})`

}
document.querySelector("#prev").addEventListener('click' , prev )
function prev (){
    imgIndex--
    if (imgIndex == -1) {
        imgIndex =  imgs.length - 1
    }
    // console.log(imgIndex);
     var imgSrc = imgs[imgIndex].getAttribute("src")
     document.querySelector("#pop-up-cont").style.backgroundImage = `url(${imgSrc})`

}
document.body.addEventListener('keyup' , function(e){
    console.log(e);
    if (e.code == "ArrowRight"){
        next()
    }else if (e.code =="Arroeleft"){
        prev()
    }else if (e.code == "Wscape"){
        close()
    }
})


