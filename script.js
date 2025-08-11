document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Add click event listeners to all tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        const activeButton = document.querySelector('.tab-button.active');
        const allButtons = Array.from(tabButtons);
        const currentIndex = allButtons.indexOf(activeButton);
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            let nextIndex;
            
            if (e.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % allButtons.length;
            } else {
                nextIndex = (currentIndex - 1 + allButtons.length) % allButtons.length;
            }
            
            allButtons[nextIndex].click();
            allButtons[nextIndex].focus();
        }
    });
    
    // Add smooth scrolling for mobile when tab content changes
    function smoothScrollToContent() {
        const content = document.querySelector('.content');
        if (window.innerWidth <= 768) {
            content.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }
    
    // Attach smooth scroll to tab buttons on mobile
    tabButtons.forEach(button => {
        button.addEventListener('click', smoothScrollToContent);
    });
    
    // Add touch/swipe support for mobile
    let startX = null;
    let startY = null;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        
        // Only trigger swipe if horizontal movement is greater than vertical
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            const activeButton = document.querySelector('.tab-button.active');
            const allButtons = Array.from(tabButtons);
            const currentIndex = allButtons.indexOf(activeButton);
            
            if (deltaX > 0 && currentIndex > 0) {
                // Swipe right - go to previous tab
                allButtons[currentIndex - 1].click();
            } else if (deltaX < 0 && currentIndex < allButtons.length - 1) {
                // Swipe left - go to next tab
                allButtons[currentIndex + 1].click();
            }
        }
        
        startX = null;
        startY = null;
    });
    
    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.image-placeholder, .video-placeholder, .overview-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
        
        // Add click handlers for future functionality
        element.addEventListener('click', function() {
            if (this.classList.contains('image-placeholder')) {
                console.log('Image placeholder clicked - ready for image upload/display');
            } else if (this.classList.contains('video-placeholder')) {
                console.log('Video placeholder clicked - ready for video embed');
            }
        });
    });
    
    // Add accessibility features
    tabButtons.forEach((button, index) => {
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', button.classList.contains('active'));
        button.setAttribute('tabindex', button.classList.contains('active') ? '0' : '-1');
    });
    
    tabContents.forEach(content => {
        content.setAttribute('role', 'tabpanel');
        content.setAttribute('aria-hidden', !content.classList.contains('active'));
    });
    
    // Update aria attributes when tab changes
    const originalAddEventListener = HTMLElement.prototype.addEventListener;
    tabButtons.forEach(button => {
        const originalClickHandler = button.onclick;
        button.addEventListener('click', function() {
            // Update aria attributes
            tabButtons.forEach(btn => {
                btn.setAttribute('aria-selected', btn === this);
                btn.setAttribute('tabindex', btn === this ? '0' : '-1');
            });
            
            tabContents.forEach(content => {
                content.setAttribute('aria-hidden', !content.classList.contains('active'));
            });
        });
    });
});