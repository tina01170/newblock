$(document).ready(function() {

    $(".menu-btn").click(function() {
        $(".sidebar").addClass("active");
        $(".menu-btn").css("visibility","hidden");
    });

    $(".close-btn").click(function() {
        $(".sidebar").removeClass("active");
        $(".menu-btn").css("visibility","visible");
    });

    // Scroll to Top 
	$(window).on('scroll', function() {
		if ($(this).scrollTop() < 150) {
			$('.topbutton') .fadeOut();
		} else {
			$('.topbutton') .fadeIn();
		}
	});

	$(".topbutton").on('click',function() {
		$('html ,body').animate({scrollTop : 0},"slow");
	});


    /*tab posts*/ 

    $('.tab-container:first').css("display",'block');
    var $contents = $('.tab-container'); 

    var currIndex = 0;    //顯示當前內容div 的下標

    $('#tab-navigation>li').click(function () { // 隐式遍历 //alert('----')
        // 隐藏当前已经显示的内容div
        $contents[currIndex].style.display = 'none';
        // 显示对应的内容div
        // 得到当前点击的Li在兄弟中下标 
        var index = $(this).index();
        // 找到对应的内容div,并显示 
        $contents[index].style.display = 'block';
        // 更新下标
        currIndex = index;
    })
})