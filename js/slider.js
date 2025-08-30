
let scrollcontainer = document.querySelector(".carousel");
let prebtn = document.getElementById("prev");
let nextbtn = document.getElementById("next");
      
prebtn.addEventListener("click",function(){
    scrollcontainer.scrollLeft -= 335;
});
  
nextbtn.addEventListener("click",function(){
    scrollcontainer.scrollLeft += 335;
    scrollcontainer.style.scrollBehavior = "smooth";
});
  
