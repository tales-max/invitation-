document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    
    openBtn.addEventListener('click', () => {
        gsap.to("#gate", {
            duration: 1.8,
            y: "-100%",
            ease: "expo.inOut",
            onComplete: () => {
                document.getElementById('gate').style.display = 'none';
            }
        });

        gsap.to("#main", { 
            duration: 1, 
            opacity: 1, 
            delay: 0.5 
        });

        gsap.to(".reveal", {
            duration: 1.5,
            opacity: 1,
            y: 0,
            stagger: 0.2,
            delay: 0.8,
            ease: "power4.out"
        });
    });
});
