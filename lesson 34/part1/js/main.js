// function printNames(){
   
//     document.write("Rioni");
//     document.write("Arti");
//     setTimeout(function(){document.write("Rion");},3000);
//     document.write("Donjeta")

// }


// printNames()

var colors = ["red", "green", "purple", "yellow"]
var names = ["rion", "art", "getoar", "donjeta"]

function ndryshoBackground(){
    document.querySelector('body').style.background=colors[Math.floor(Math.random()*colors.length)]
}
ndryshoBackground()

function ndryshoEmrin(){
    document.querySelector('p').innerHTML=names[Math.floor(Math.random()*colors.length)]

}

setInterval(ndryshoBackground,1000)
setInterval(ndryshoEmrin,1000)