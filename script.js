$(document).ready(function() {
    
    // Mobile menu toggle
    $('.hamburger').click(function() {
        $(this).toggleClass('active');
        $('.nav-links').toggleClass('active');
        
        // Animate hamburger
        if($(this).hasClass('active')) {
            $(this).find('span:nth-child(1)').css('transform', 'rotate(45deg) translateY(10px)');
            $(this).find('span:nth-child(2)').css('opacity', '0');
            $(this).find('span:nth-child(3)').css('transform', 'rotate(-45deg) translateY(-10px)');
        } else {
            $(this).find('span').css({'transform': 'none', 'opacity': '1'});
        }
    });
    
    // Close mobile menu when link is clicked
    $('.nav-links a').click(function() {
        $('.nav-links').removeClass('active');
        $('.hamburger').removeClass('active');
        $('.hamburger span').css({'transform': 'none', 'opacity': '1'});
    });
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if(target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });
    
    // Counter animation
    function animateCounter() {
        $('.counter').each(function() {
            const $this = $(this);
            const target = parseInt($this.attr('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(function() {
                current += step;
                if(current >= target) {
                    $this.text(target + '+');
                    clearInterval(timer);
                } else {
                    $this.text(Math.floor(current) + '+');
                }
            }, 16);
        });
    }
    
    // Trigger counter animation when visible
    var counterAnimated = false;
    $(window).scroll(function() {
        if($('.quick-stats').length) {
            var statsOffset = $('.quick-stats').offset().top;
            var scrollTop = $(window).scrollTop();
            var windowHeight = $(window).height();
            
            if(scrollTop + windowHeight > statsOffset && !counterAnimated) {
                animateCounter();
                counterAnimated = true;
            }
        }
    });
    
    // Typing effect for hero text
    if($('.typing-text').length) {
        const text = $('.typing-text').text();
        $('.typing-text').text('');
        let i = 0;
        
        function typeWriter() {
            if(i < text.length) {
                $('.typing-text').append(text.charAt(i));
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
    
    // Tab functionality
    $('.tab-btn').click(function() {
        const tab = $(this).attr('data-tab');
        
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        
        $('.tab-pane').removeClass('active');
        $('#' + tab).addClass('active');
        
        // Animate skill bars when skills tab is shown
        if(tab === 'skills') {
            animateSkills();
        }
    });
    
    // Animate skill bars
    function animateSkills() {
        $('.skill-progress').each(function() {
            const progress = $(this).attr('data-progress');
            $(this).css('width', progress + '%');
        });
    }
    
    // Trigger skill animation on page load if skills are visible
    if($('#skills').hasClass('active')) {
        setTimeout(animateSkills, 300);
    }
    
    // Portfolio filter
    $('.filter-btn').click(function() {
        const filter = $(this).attr('data-filter');
        
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        $('.portfolio-item').each(function() {
            if(filter === 'all') {
                $(this).fadeIn(400).removeClass('hide');
            } else {
                const category = $(this).attr('data-category');
                if(category === filter) {
                    $(this).fadeIn(400).removeClass('hide');
                } else {
                    $(this).fadeOut(400).addClass('hide');
                }
            }
        });
    });
    
    // Contact form submission
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        const name = $('#name').val();
        const email = $('#email').val();
        const subject = $('#subject').val();
        const message = $('#message').val();
        
        // Simple validation
        if(name && email && subject && message) {
            $('#form-message')
                .removeClass('error')
                .addClass('success')
                .text('Thank you! Your message has been sent successfully.')
                .fadeIn();
            
            // Reset form
            $('#contactForm')[0].reset();
            
            // Hide message after 5 seconds
            setTimeout(function() {
                $('#form-message').fadeOut();
            }, 5000);
        } else {
            $('#form-message')
                .removeClass('success')
                .addClass('error')
                .text('Please fill in all fields.')
                .fadeIn();
        }
    });
    
    // Scroll to top button
    $(window).scroll(function() {
        if($(this).scrollTop() > 300) {
            $('#scroll-top').addClass('show');
        } else {
            $('#scroll-top').removeClass('show');
        }
    });
    
    $('#scroll-top').click(function() {
        $('html, body').animate({scrollTop: 0}, 800);
    });
    
    // Download resume button
    $('.download-btn').click(function() {
        alert('PDF download functionality would be implemented here using a library like jsPDF or html2pdf.js');
    });
    
    // Add parallax effect
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        $('.hero-image').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    });
    
    // Navbar background on scroll
    $(window).scroll(function() {
        if($(this).scrollTop() > 50) {
            $('.navbar').css('box-shadow', '0 5px 20px rgba(0,0,0,0.1)');
        } else {
            $('.navbar').css('box-shadow', '0 10px 30px rgba(0,0,0,0.1)');
        }
    });
    
});

// Vanilla JavaScript animations
document.addEventListener('DOMContentLoaded', function() {
    
    // Fade-in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);
    });
    
});
