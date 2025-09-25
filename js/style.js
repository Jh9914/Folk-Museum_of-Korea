$(document).ready(function () {

    const $scope = $(".gnblistWrap");

    const openAll = () => {
        $(".gnbList").stop(true, true).slideDown(300);
        $(".hideBox").stop(true, true).slideDown(300);
        $(".menuIcon").addClass("add")
    };
    const closeAll = () => {
        $(".gnbList").stop(true, true).slideUp(300);
        $(".hideBox").stop(true, true).slideUp(300);
        $(".menuIcon").removeClass("add")
    };

    $scope.on("mouseenter", openAll);

    $scope.on("mouseleave", closeAll);
    $scope.on("focusout", function (e) {
        if (!this.contains(e.relatedTarget)) closeAll();
    });

    $(".subBar").on("click", function () {
        $(this).find('.subBarList').slideDown();
        $(this).siblings().find('ul.subBarList').slideUp();
    });

    $(".menuIcon").on("click", function () {
        $(".sideBar").css({
            transform: "translateX(0px)"
        });

        $('.sideBox').fadeIn();
    });
    $(".sideLogo>p").on("click", function () {
        $(".sideBar").css({
            transform: 'translateX(300px)'
        });
        $('.sideBox').fadeOut();
    });

    $('.sideBox').on("click", function (){
        $(".sideBar").css({
            transform: 'translateX(300px)'
        });
        $('.sideBox').fadeOut();
    })

});