    document.addEventListener("DOMContentLoaded", () => {
        const counters = document.querySelectorAll('.counter');
        const speed = 200; // Adjust for medium speed
        
        const animate = () => {
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = Math.ceil(target / speed);
                    
                    if (count < target) {
                        counter.innerText = count + increment;
                        setTimeout(updateCount, 40);
                    } else {
                        counter.innerText = target + (target >= 100 ? '+' : '');
                    }
                };
                updateCount();
            });
        };

        // Trigger animation on scroll (AOS ensures visibility)
        let started = false;
        window.addEventListener("scroll", () => {
            const section = document.querySelector("section.py-20.bg-gray-100");
            const rect = section.getBoundingClientRect();
            if (!started && rect.top < window.innerHeight) {
                animate();
                started = true;
            }
        });
    });
