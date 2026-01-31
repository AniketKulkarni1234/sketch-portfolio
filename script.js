document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".sketch-card");

    // ===== Professional Fade-in Animation for Sketches =====
    cards.forEach((card, index) => {
        card.style.display = "block";
        card.style.opacity = 0;
        card.style.transform = "scale(0.95) translateY(20px)";
        setTimeout(() => {
            card.style.transition = "transform 0.5s ease, opacity 0.5s ease";
            card.style.opacity = 1;
            card.style.transform = "scale(1) translateY(0)";
        }, index * 50); // stagger effect
    });

    // ===== Load More Button (Optional) =====
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
        let visibleCount = 12;
        let loadStep = 8;

        // hide images after first 12
        cards.forEach((card, index) => {
            if (index >= visibleCount) card.style.display = "none";
        });

        loadMoreBtn.addEventListener("click", () => {
            let shown = 0;
            cards.forEach(card => {
                if (card.style.display === "none" && shown < loadStep) {
                    card.style.display = "block";
                    card.style.opacity = 0;
                    card.style.transform = "scale(0.95) translateY(20px)";
                    setTimeout(() => {
                        card.style.transition = "transform 0.5s ease, opacity 0.5s ease";
                        card.style.opacity = 1;
                        card.style.transform = "scale(1) translateY(0)";
                    }, 50);
                    shown++;
                }
            });

            const anyHidden = [...cards].some(card => card.style.display === "none");
            if (!anyHidden) loadMoreBtn.style.display = "none";
        });
    }
});

// ===== LIGHTBOX =====
function openLightbox(img) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";
    lightbox.style.backdropFilter = "blur(5px)"; // background blur
    lightboxImg.src = img.src;
    lightboxImg.style.transform = "scale(0.8)";
    setTimeout(() => {
        lightboxImg.style.transition = "transform 0.5s ease";
        lightboxImg.style.transform = "scale(1)";
    }, 50);
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    lightbox.style.display = "none";
}

// Close lightbox with Esc key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
});

// ===== SMOOTH SCROLL FOR NAVBAR + ACTIVE LINK =====
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // prevent default jump
        const targetId = this.getAttribute('href').substring(1); // remove #
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // navbar offset
                behavior: 'smooth'
            });
        }

        // Update active class
        document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Optional: Highlight Active Section on Scroll =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 80; // offset for navbar
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
            const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
});


// Page load animations
document.addEventListener("DOMContentLoaded", () => {
    // Add class 'loaded' to body to trigger CSS animations
    document.body.classList.add("loaded");

    // Gallery cards staggered fade-in
    const cards = document.querySelectorAll(".sketch-card");
    cards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = "scale(0.95) translateY(20px)";
        setTimeout(() => {
            card.style.transition = "transform 0.5s ease, opacity 0.5s ease";
            card.style.opacity = 1;
            card.style.transform = "scale(1) translateY(0)";
        }, index * 100); // staggered effect
    });
});
// Optional: Dynamic floating shapes (dots) for more flair
const createParticle = () => {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = `${Math.random() * 6 + 4}px`;
    particle.style.height = particle.style.width;
    particle.style.borderRadius = '50%';
    particle.style.background = 'rgba(230,126,34,0.12)';
    particle.style.top = `${Math.random() * window.innerHeight}px`;
    particle.style.left = `${Math.random() * window.innerWidth}px`;
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = 0;
    particle.style.animation = `floatParticle ${Math.random()*20+10}s linear infinite`;
    document.body.appendChild(particle);

    // Remove particle after animation
    setTimeout(() => {
        particle.remove();
    }, 25000);
}

// Create multiple particles
for(let i=0;i<30;i++){
    createParticle();
}
// ===== LIGHTBOX =====
function openLightbox(img) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";
    lightbox.style.backdropFilter = "blur(5px)";
    lightboxImg.src = img.src;
    lightboxImg.style.transform = "scale(0.8)";
    lightboxImg.style.opacity = 0;

    setTimeout(() => {
        lightboxImg.style.transition = "transform 0.5s ease, opacity 0.5s ease";
        lightboxImg.style.transform = "scale(1)";
        lightboxImg.style.opacity = 1;
    }, 50);
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    lightbox.style.display = "none";
}

// Attach click event to all sketches
document.querySelectorAll('.sketch-card img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img));
});

// Close lightbox on click outside image
document.getElementById('lightbox').addEventListener('click', e => {
    if(e.target.id === 'lightbox') closeLightbox();
});

// Close lightbox with Esc key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
})

