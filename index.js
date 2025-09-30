         
//Fuctions for side-navabarr
var sidenav=document.querySelector(".side-navbar")


function showNavbar()
{
           sidenav.style.left="0"
}

function closeNavbar()
{
           sidenav.style.left="-60%"
}



//carousel Functions


document.addEventListener('DOMContentLoaded', function() {
            const carouselSlides = document.querySelector('.carousel-slides');
            const slides = document.querySelectorAll('.carousel-slide');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const indicators = document.querySelectorAll('.carousel-indicator');
            
            let currentIndex = 0;
            const slideCount = slides.length;
            let autoSlideInterval;
            
            // Function to update carousel position
            function updateCarousel() {
                carouselSlides.style.transform = `translateX(-${currentIndex * 100}%)`;
                
                // Update active indicator
                indicators.forEach((indicator, index) => {
                    if (index === currentIndex) {
                        indicator.classList.add('active');
                    } else {
                        indicator.classList.remove('active');
                    }
                });
            }
            
            // Function to go to next slide
            function nextSlide() {
                currentIndex = (currentIndex + 1) % slideCount;
                updateCarousel();
            }
            
            // Function to go to previous slide
            function prevSlide() {
                currentIndex = (currentIndex - 1 + slideCount) % slideCount;
                updateCarousel();
            }
            
            // Function to start auto sliding
            function startAutoSlide() {
                autoSlideInterval = setInterval(nextSlide, 5000);
            }
            
            // Function to stop auto sliding
            function stopAutoSlide() {
                clearInterval(autoSlideInterval);
            }
            
            // Event listeners for navigation buttons
            nextBtn.addEventListener('click', () => {
                stopAutoSlide();
                nextSlide();
                startAutoSlide();
            });
            
            prevBtn.addEventListener('click', () => {
                stopAutoSlide();
                prevSlide();
                startAutoSlide();
            });
            
            // Event listeners for indicators
            indicators.forEach(indicator => {
                indicator.addEventListener('click', () => {
                    stopAutoSlide();
                    currentIndex = parseInt(indicator.getAttribute('data-index'));
                    updateCarousel();
                    startAutoSlide();
                });
            });
            
            // Pause auto slide on hover
            carouselSlides.addEventListener('mouseenter', stopAutoSlide);
            carouselSlides.addEventListener('mouseleave', startAutoSlide);
            
            // Start auto sliding initially
            startAutoSlide();
        });
    