// Password for investor portal (currently set to 123456)
const INVESTOR_PASSWORD = '123456';

// DOM Elements
const investorPortalBtn = document.getElementById('investor-portal-btn');
const investorModal = document.getElementById('investor-modal');
const closeModalBtn = document.getElementById('close-modal');
const userNameInput = document.getElementById('user-name');
const userEmailInput = document.getElementById('user-email');
const passwordInput = document.getElementById('password-input');
const loginBtn = document.getElementById('login-btn');
const passwordError = document.getElementById('password-error');
const tabBtns = document.querySelectorAll('.tab-btn');
const showContents = document.querySelectorAll('.show-content');
const mediaTabs = document.querySelectorAll('.media-tab');
const videoPlayers = document.querySelectorAll('.video-player');
const scriptReaders = document.querySelectorAll('.script-reader');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Authentication state
let isAuthenticated = false;
let currentUser = null;

// Investor Portal Modal Functions
function openModal() {
    investorModal.classList.add('active');
    userNameInput.focus();
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    investorModal.classList.remove('active');
    userNameInput.value = '';
    userEmailInput.value = '';
    passwordInput.value = '';
    passwordError.textContent = '';
    document.body.style.overflow = ''; // Restore scrolling
}

// Event Listeners for Modal
if (investorPortalBtn) {
    investorPortalBtn.addEventListener('click', openModal);
}
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// Close modal when clicking outside
if (investorModal) {
    investorModal.addEventListener('click', (e) => {
        if (e.target === investorModal) {
            closeModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && investorModal && investorModal.classList.contains('active')) {
        closeModal();
    }
});

// Investor Portal Login
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        const name = userNameInput.value.trim();
        const email = userEmailInput.value.trim();
        const enteredPassword = passwordInput.value;
        
        // Validate inputs
        if (!name || !email || !enteredPassword) {
            passwordError.textContent = 'Please fill in all fields.';
            return;
        }
        
        if (!isValidEmail(email)) {
            passwordError.textContent = 'Please enter a valid email address.';
            return;
        }
        
        if (enteredPassword === INVESTOR_PASSWORD) {
            // Success - authenticate user and store in database
            isAuthenticated = true;
            currentUser = userDB.addUser(name, email);
            authenticateUser();
            closeModal();
        } else {
            passwordError.textContent = 'Incorrect password. Please try again.';
            passwordInput.value = '';
            passwordInput.focus();
        }
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enter key for form inputs
if (userNameInput) {
    userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            userEmailInput.focus();
        }
    });
}

if (userEmailInput) {
    userEmailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            passwordInput.focus();
        }
    });
}

if (passwordInput) {
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });
}

// Function to authenticate user and show full website
function authenticateUser() {
    // Only run on the home page
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        // Hide the landing page content
        const landingContent = document.querySelector('.landing-content');
        if (landingContent) {
            landingContent.innerHTML = `
                <h1>Welcome to Pearl Light Productions</h1>
                <p>Access granted to our portfolio</p>
                <div class="cta-buttons">
                    <a href="about.html" class="cta-btn primary">About Us</a>
                    <a href="shows.html" class="cta-btn secondary">Our Shows</a>
                </div>
            `;
        }
        
        // Show navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('hidden');
        });
        
        // Show footer
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.classList.remove('hidden');
        }
    }
}

// Check if user is already authenticated (for page navigation)
function checkAuthentication() {
    // Check if we're on a page other than the home page
    if (window.location.pathname !== '/' && !window.location.pathname.endsWith('index.html')) {
        // For now, allow access to About and Shows pages
        // In a real implementation, you might want to check session/localStorage
        return true;
    }
    return isAuthenticated;
}

// Show Tab Switching (for shows page)
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetShow = btn.getAttribute('data-show');
        
        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        showContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        const targetContent = document.getElementById(targetShow);
        if (targetContent) {
            targetContent.classList.add('active');
        }
        
        // Update body background based on selected show
        updateBodyBackground(targetShow);
        
        // Reset media tabs to video when switching shows
        resetMediaTabs();
    });
});

// Function to update body background
function updateBodyBackground(showName) {
    // Remove all show background classes
    document.body.classList.remove('show-kowloon', 'show-all-time-high', 'show-claret', 'show-elixir', 'show-rusty-nickels');
    
    // Add the appropriate background class
    if (showName === 'kowloon') {
        document.body.classList.add('show-kowloon');
    } else if (showName === 'all-time-high') {
        document.body.classList.add('show-all-time-high');
    } else if (showName === 'claret') {
        document.body.classList.add('show-claret');
    } else if (showName === 'elixir') {
        document.body.classList.add('show-elixir');
    } else if (showName === 'rusty-nickels') {
        document.body.classList.add('show-rusty-nickels');
    }
}

// Media Tab Switching (Pitch Deck/Script)
mediaTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const mediaType = tab.getAttribute('data-media');
        const showContent = tab.closest('.show-content');
        
        if (showContent) {
            // Remove active class from all media tabs in this show
            showContent.querySelectorAll('.media-tab').forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding media content
            const videoPlayer = showContent.querySelector('.video-player');
            const scriptReader = showContent.querySelector('.script-reader');
            
            if (mediaType === 'pitch-deck') {
                if (videoPlayer) videoPlayer.classList.add('active');
                if (scriptReader) scriptReader.classList.remove('active');
            } else if (mediaType === 'script') {
                if (scriptReader) scriptReader.classList.add('active');
                if (videoPlayer) videoPlayer.classList.remove('active');
            }
        }
    });
});

// Reset media tabs to pitch deck
function resetMediaTabs() {
    showContents.forEach(showContent => {
        const mediaTabs = showContent.querySelectorAll('.media-tab');
        const videoPlayer = showContent.querySelector('.video-player');
        const scriptReader = showContent.querySelector('.script-reader');
        
        mediaTabs.forEach(tab => tab.classList.remove('active'));
        if (mediaTabs[0]) mediaTabs[0].classList.add('active'); // First tab (pitch deck)
        
        if (videoPlayer) videoPlayer.classList.add('active');
        if (scriptReader) scriptReader.classList.remove('active');
    });
}

// Fullscreen functionality for script iframes
function toggleFullscreen(iframeId) {
    const iframe = document.getElementById(iframeId);
    if (!iframe) return;
    
    if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
    } else if (iframe.webkitRequestFullscreen) { // Safari
        iframe.webkitRequestFullscreen();
    } else if (iframe.msRequestFullscreen) { // IE/Edge
        iframe.msRequestFullscreen();
    }
}

// Mobile Navigation Toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        }
    }
});

// Function to embed Canva/Adobe Spark videos
function embedVideo(containerId, videoUrl) {
    const container = document.getElementById(containerId);
    if (container && videoUrl) {
        // Clear placeholder content
        container.innerHTML = '';
        
        // Create iframe for video embedding
        const iframe = document.createElement('iframe');
        iframe.src = videoUrl;
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '8px';
        iframe.allowFullscreen = true;
        
        container.appendChild(iframe);
    }
}

// Function to embed PDF scripts
function embedScript(containerId, pdfUrl) {
    const container = document.getElementById(containerId);
    if (container && pdfUrl) {
        // Clear placeholder content
        container.innerHTML = '';
        
        // Create iframe for PDF embedding
        const iframe = document.createElement('iframe');
        iframe.src = pdfUrl;
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '8px';
        
        container.appendChild(iframe);
    }
}

// Function to make script reader fullscreen
function makeScriptFullscreen(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.classList.toggle('fullscreen');
        
        // Add close button when in fullscreen
        if (container.classList.contains('fullscreen')) {
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '×';
            closeBtn.style.cssText = `
                position: absolute;
                top: 20px;
                right: 20px;
                background: #333;
                color: #fff;
                border: none;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                font-size: 24px;
                cursor: pointer;
                z-index: 2001;
            `;
            closeBtn.addEventListener('click', () => {
                container.classList.remove('fullscreen');
                closeBtn.remove();
            });
            container.appendChild(closeBtn);
        }
    }
}

// Add fullscreen functionality to script readers
scriptReaders.forEach(reader => {
    reader.addEventListener('dblclick', () => {
        makeScriptFullscreen(reader.id);
    });
});

// Add loading states for better UX
function showLoading(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '<div class="loading"></div>';
    }
}

function hideLoading(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        const loading = container.querySelector('.loading');
        if (loading) {
            loading.remove();
        }
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.show-content, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Video autoplay handling for mobile
document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.landing-video');
    if (video) {
        // Pause video on mobile to save data
        if (window.innerWidth <= 768) {
            video.pause();
        }
        
        // Add play button for mobile
        if (window.innerWidth <= 768) {
            const playBtn = document.createElement('button');
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0, 0, 0, 0.7);
                color: #fff;
                border: none;
                border-radius: 50%;
                width: 80px;
                height: 80px;
                font-size: 24px;
                cursor: pointer;
                z-index: 10;
            `;
            playBtn.addEventListener('click', () => {
                video.play();
                playBtn.style.display = 'none';
            });
            document.querySelector('.landing').appendChild(playBtn);
        }
    }
    
    // Initialize background for shows page
    if (window.location.pathname.includes('shows.html') || document.querySelector('.shows-section')) {
        // Set default background to Kowloon (first show)
        updateBodyBackground('kowloon');
    }
});

// Export functions for external use
window.PearlLight = {
    embedVideo,
    embedScript,
    makeScriptFullscreen,
    showLoading,
    hideLoading,
    authenticateUser,
    userDB
};
