$(document).ready(function(){
	$('.real-support__cards>.card').on('click' ,function(e){
    $(this).toggleClass("opened");
    if ($(this).hasClass('opened')) {
      $(this).find(".symbol").text("-");
      $(this).find("p").slideDown(300);
    } else{
      $(this).find(".symbol").text("+");
      $(this).find("p").slideUp(300);      
    }
  });
  $('.trader-payouts').each(function(){
    var section = this;
    var $cta = $(section).find('.trader-payouts__cta');
    var swiperEl = section.querySelector('.trader-swiper');
    if (!swiperEl || typeof window.Swiper === 'undefined') return;
    var instance = new window.Swiper(swiperEl, {
      effect: 'cards',
      grabCursor: true,
      loop: true,
      speed: 600,
      longSwipes: false,
      longSwipesRatio: 0.25,
      shortSwipes: true,
      threshold: 6,
      followFinger: true,
      resistanceRatio: 0.85,
      cardsEffect: {
        slideShadows: false,
        perSlideOffset: 12,
        perSlideRotate: 0
      }
    });
    // Ensure every swipe-end snap uses the full `speed` duration so quick
    // flicks don't skip the animation.
    instance.on('touchEnd', function () {
      this.params.speed = 600;
    });
    instance.on('slideChangeTransitionStart', function () {
      this.params.speed = 600;
    });
    $cta.on('click', function(e){
      e.preventDefault();
      instance.slideNext();
    });
  });
});