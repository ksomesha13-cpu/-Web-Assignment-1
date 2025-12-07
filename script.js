$(document).ready(function() {
    console.log('✅ Resume Portfolio loaded with jQuery 3.7.1!');
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        let target = $($(this).attr('href'));
        $('html, body').animate({ scrollTop: target.offset().top - 80 }, 800);
    });
    
    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
    
    // Animate skill bars
    $('.skill-progress').each(function() {
        let width = $(this).attr('data-width');
        $(this).css('width', width);
    });
    
    // Hero text animation
    $('.hero-title').addClass('animate');
    setTimeout(() => $('.hero-subtitle').addClass('animate'), 500);
    
    // Download resume simulation
    $('#downloadResume').on('click', function(e) {
        e.preventDefault();
        alert('📄 Resume PDF downloaded successfully!\n(In production, this would trigger actual PDF download)');
    });
    
    // Mobile menu toggle
    $('.hamburger').on('click', function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });
});
