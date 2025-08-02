$(document).ready(function() {
    $('#responsive').lightSlider({
        item: 3,
        loop: true,
        slideMove: 1,
        slideMargin: 40,
        easing: 'cubic-bezier(0.25, 0, 0.25, 1)',
        speed: 600,
        pager: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    item: 2,
                    slideMove: 1,
                    slideMargin: 35
                    ,
                }
            },
            {
                breakpoint: 650,
                settings: {
                    item: 1,
                    slideMove: 1,
                    slideMargin: 17,
                }
            }
        ]
    });
});