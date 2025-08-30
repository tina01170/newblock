
    let slideIndex = 1;

    showSlide(slideIndex);

    //上一頁
    let prev = document.getElementById("prev");
     
    prev.onclick = function(){
        showSlide((slideIndex -= 1));
    }
    //下一頁
    let next = document.getElementById("next");
        
    next.onclick = function(){
        showSlide((slideIndex += 1))
    }	

    function showSlide(num) {
        let list = document.getElementsByClassName("slide");
          
        if (num > list.length) {
            slideIndex = 1;
        }

        if (num < 1) {
            slideIndex = list.length;
        }
            
        for (let i = 0; i < list.length; i++) {
            list[i].style.display = "none";
        }
            
        list[slideIndex - 1].style.display = "block";   
    }
 
    setInterval(function () {
        showSlide();
    }, 1000);