// Additional JavaScript functionality

// Smooth scroll implementation with Lenis-like feel
class SmoothScroll {
    constructor() {
        this.current = 0;
        this.target = 0;
        this.ease = 0.075;
        this.init();
    }
    
    init() {
        document.body.style.height = `${document.documentElement.scrollHeight}px`;
        this.animate();
    }
    
    animate() {
        this.target = window.scrollY;
        this.current += (this.target - this.current) * this.ease;
        
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Intersection Observer for reveal animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('section:first-of-type');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Mouse trail effect
class MouseTrail {
    constructor() {
        this.points = [];
        this.maxPoints = 20;
        this.init();
    }
    
    init() {
        window.addEventListener('mousemove', (e) => {
            this.addPoint(e.clientX, e.clientY);
        });
        
        this.animate();
    }
    
    addPoint(x, y) {
        this.points.push({ x, y, age: 0 });
        if (this.points.length > this.maxPoints) {
            this.points.shift();
        }
    }
    
    animate() {
        this.points.forEach((point, i) => {
            point.age++;
            if (point.age > 50) {
                this.points.splice(i, 1);
            }
        });
        
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Initialize mouse trail (optional, can be enabled if needed)
// const trail = new MouseTrail();

// WebGL distortion on scroll
let scrollSpeed = 0;
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const st = window.pageYOffset || document.documentElement.scrollTop;
    scrollSpeed = Math.abs(st - lastScrollTop);
    lastScrollTop = st;
    
    // Apply distortion to WebGL mesh based on scroll speed
    if (typeof mesh !== 'undefined' && mesh.material.uniforms) {
        mesh.material.uniforms.uTime.value += scrollSpeed * 0.001;
    }
});

// Form input animations
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });
});

// Project filter (if needed for future expansion)
const filterProjects = (category) => {
    const projects = document.querySelectorAll('.project-card');
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
            setTimeout(() => project.classList.add('visible'), 10);
        } else {
            project.classList.remove('visible');
            setTimeout(() => project.style.display = 'none', 300);
        }
    });
};

// Performance optimization: Pause WebGL when tab is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause expensive animations
    } else {
        // Resume animations
    }
});

// Touch device detection
const isTouchDevice = () => {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
};

// Disable custom cursor on touch devices
if (isTouchDevice()) {
    document.body.style.cursor = 'auto';
    document.querySelectorAll('.cursor-dot, .cursor-outline').forEach(el => {
        el.style.display = 'none';
    });
}

// Preload critical images
const preloadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
    });
};

window.addEventListener('load', preloadImages);

// Error handling for WebGL
window.addEventListener('error', (e) => {
    if (e.message.includes('WebGL') || e.message.includes('Three.js')) {
        console.warn('WebGL error detected, falling back to static background');
        document.getElementById('webgl-canvas').style.display = 'none';
        document.body.style.background = 'linear-gradient(to bottom, #050505, #0a0a0a)';
    }
});