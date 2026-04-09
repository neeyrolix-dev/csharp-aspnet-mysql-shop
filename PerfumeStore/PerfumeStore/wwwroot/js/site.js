$(function () {
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }

    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 50) {
            $('#mainHeader').addClass('scrolled');
        } else {
            $('#mainHeader').removeClass('scrolled');
        }
    });
});

function toggleSearch() {
    $('#searchOverlay').toggleClass('active');
    if ($('#searchOverlay').hasClass('active')) {
        $('.search-input').trigger('focus');
    }
}