// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Tier Tabs =====
const tierTabs = document.querySelectorAll('.tier-tab');
const tierContents = document.querySelectorAll('.tier-content');

tierTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active from all
        tierTabs.forEach(t => t.classList.remove('active'));
        tierContents.forEach(c => c.classList.remove('active'));

        // Add active to clicked
        tab.classList.add('active');
        const tierId = tab.getAttribute('data-tier');
        document.getElementById(`tier-${tierId}`).classList.add('active');
    });
});

// ===== Form Submission =====
const dataForm = document.getElementById('dataForm');
const formSuccess = document.getElementById('formSuccess');

if (dataForm) {
    dataForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide form, show success
        dataForm.style.display = 'none';
        formSuccess.classList.add('show');
    });
}

// ===== Animated Counters =====
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        
        el.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(update);
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation if it has impact numbers
            const counters = entry.target.querySelectorAll('.impact-number');
            counters.forEach(counter => {
                if (!counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    animateCounter(counter);
                }
            });
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('.section, .impact-bar').forEach(section => {
    observer.observe(section);
});

// ===== Video Placeholder Click =====
const videoPlayer = document.getElementById('videoPlayer');
if (videoPlayer) {
    videoPlayer.addEventListener('click', () => {
        videoPlayer.innerHTML = `
            <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:white;font-size:18px;font-weight:600;">
                <div style="text-align:center;">
                    <div style="font-size:48px;margin-bottom:16px;">▶</div>
                    <p>Video would play here</p>
                    <p style="font-size:13px;opacity:0.5;margin-top:8px;">CEO Rajiv Krishnamurthy's Full Address</p>
                </div>
            </div>
        `;
    });
}

// ===== Mobile Menu Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '64px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'white';
        navLinks.style.padding = '24px';
        navLinks.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)';
        navLinks.style.gap = '16px';
    });
}
