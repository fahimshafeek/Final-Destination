gsap.registerPlugin(ScrollTrigger);

// Load all our audio elements
const audioHamilton = document.getElementById("audio-hamilton");
const audioDisk = document.getElementById("audio-disk");
const audioSteve = document.getElementById("audio-steve");
const audioCloser = document.getElementById("audio-closer");
const audioRomeo = document.getElementById("audio-romeo");

// --- AUDIO UNLOCKER / START BUTTON LOGIC ---
document.getElementById("start-btn").addEventListener("click", () => {
    // Silently unlock audio context for all tracks
    audioHamilton.play().then(() => audioHamilton.pause()).catch(() => {});
    audioDisk.play().then(() => audioDisk.pause()).catch(() => {});
    audioSteve.play().then(() => audioSteve.pause()).catch(() => {});
    audioCloser.play().then(() => audioCloser.pause()).catch(() => {});
    audioRomeo.play().then(() => audioRomeo.pause()).catch(() => {});

    gsap.to("#start-screen", { 
        opacity: 0, 
        duration: 0.8, 
        onComplete: () => {
            document.getElementById("start-screen").style.display = "none";
            document.body.classList.remove("locked");
        }
    });
});

// --- MASTER TIMELINE ---
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#master-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, 
    }
});

// --- SCENE 1: THE SHACK ---
gsap.set("#scene-shack", { opacity: 1, visibility: "visible" });

tl.fromTo(".scene-content .fade-text", 
    { opacity: 0, y: 50 }, 
    { opacity: 1, y: 0, duration: 1, stagger: 0.5 }
)
.to(".scene-content .fade-text", { opacity: 0, y: -50, duration: 1 }, "+=0.5")
.to(".shack-world", { y: "100vh", duration: 3.5, ease: "power2.inOut" }, "pan-up")
.to(".shack-roof", { scale: 15, duration: 3.5, ease: "power2.in" }, "zoom-start")
.to(".the-star", { boxShadow: "none", duration: 0.01 }, "-=0.5")
.to(".the-star", { scale: 300, duration: 3.5, ease: "power2.in", force3D: true }, "zoom-start")

// --- SCENE 2: THE F1 HEARTBEAT ---
.set("#scene-f1", { opacity: 1, visibility: "visible" })

.to(".f1-car-container", { 
    right: "120vw", 
    duration: 1.5, 
    ease: "none",
    onStart: () => {
        audioHamilton.currentTime = 0; 
        audioHamilton.play();
    }
})

.to(".f1-text1", { opacity: 1, duration: 0.5 }, "-=1.2") 
.to(".f1-text1", { opacity: 0, duration: 0.5 })
.set(".f1-car-container", { right: "auto", left: "50%", transform: "translateX(-50%)", width: "auto" })
.set(".f1-svg", { display: "none" }) 
.set(".morphing-heart", { display: "block" }) 
.to(".f1-text2", { opacity: 1, duration: 0.5 })
.to("#shape-path", { attr: { d: "M 50,25 C 75,-5 105,25 85,55 C 65,80 50,95 50,95 C 50,95 35,80 15,55 C -5,25 25,-5 50,25 Z" }, duration: 1, ease: "power2.inOut" }, "+=0.5")
.to(".morphing-heart", { scale: 1.5, duration: 1, ease: "power2.inOut" }, "<")
.to(".f1-text2", { opacity: 0, duration: 0.5 }, "+=0.5")
.to(".f1-text3", { opacity: 1, duration: 0.5 })
.to(".morphing-heart", { scale: 1.8, duration: 0.2, yoyo: true, repeat: 5 }, "-=0.5") 
.to(".morphing-heart", { scale: 250, duration: 2, ease: "power2.in" })
.to(".f1-text3", { opacity: 0, duration: 0.5 }, "-=1") 

// --- SCENE 3: THE RECORD SCRATCH (PAATA/DAISON) ---
.set("#scene-paata", { opacity: 1, visibility: "visible" })

.to(".glitch-bg", { 
    opacity: 0.5, 
    duration: 0.1, 
    yoyo: true, 
    repeat: 3,
    onStart: () => {
        audioDisk.currentTime = 0;
        audioDisk.play();
    }
})
.to(".glitch-bg", { opacity: 1, duration: 0.1 })
.to(".p-text1", { opacity: 1, duration: 0.5 })
.to(".p-text1", { opacity: 0, duration: 0.5 })

.to(".paata-img", { 
    scale: 1, 
    rotation: 0, 
    duration: 1, 
    ease: "elastic.out(1, 0.4)",
    onStart: () => {
        audioSteve.currentTime = 0;
        audioSteve.play();
    }
})

.to(".p-text2", { opacity: 1, duration: 1, y: 250 }, "-=0.5") 
.to(".p-text2", { opacity: 0, duration: 0.5 }, "+=1")
.to(".p-text3", { opacity: 1, duration: 0.5 })
.to(".paata-img", { scale: 100, duration: 1.5, ease: "power2.in" })
.to(".p-text3", { opacity: 0, duration: 0.5 }, "-=1")
.to("#scene-paata", { opacity: 0, duration: 0.5 })

// --- SCENE 4: THE VAULT (PHOTO DOORS) ---
.set("#scene-vault", { opacity: 1, visibility: "visible" })
.to(".vault-title", { opacity: 1, duration: 0.5 })
.to(".vault-subtitle", { opacity: 1, duration: 0.5 }, "-=0.2")
.to(".frame-anim", { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "back.out(1.7)" }, "-=0.2")
.to(".vault-container", { scale: 1.1, duration: 2, ease: "none" })
.to(".vault-container", { scale: 100, opacity: 0, duration: 2.5, ease: "power2.in" })
.set("#scene-vault", { visibility: "hidden" }) 

// --- SCENE 5: THE FLIGHT INVITATION ---
.set("#scene-flight", { opacity: 1, visibility: "visible" }, "-=1.5")
.to(".c1", { 
    left: "100vw", 
    duration: 7, 
    ease: "none",
    // AUDIO SYNC 4: The Chainsmokers "Closer" drops right as the plane scene starts
    onStart: () => {
        audioSteve.pause(); // Pause Steve's audio just in case
        audioCloser.currentTime = 0;
        audioCloser.play();
    }
}, "<")
.to(".c2", { right: "100vw", duration: 8, ease: "none" }, "<")
.to(".c3", { left: "120vw", duration: 9, ease: "none" }, "<")
.to(".flight-text1", { opacity: 1, duration: 0.5 }, "-=8") 
.to(".airplane-svg", { left: "45vw", y: -30, duration: 2.5, ease: "power2.out" }, "<")
.to(".airplane-svg", { y: 0, duration: 1, ease: "sine.inOut", yoyo: true, repeat: 1 }, "-=1")
.to(".flight-text1", { opacity: 0, duration: 0.5 }, "+=0.5")
.to(".flight-text2", { opacity: 1, duration: 0.5 })
.to(".airplane-svg", { left: "120vw", y: -150, scale: 1.2, duration: 1.5, ease: "power2.in" }, "+=1")
.to(".flight-text2", { opacity: 0, duration: 0.5 }, "<")
.set("#scene-flight", { visibility: "hidden" })

// --- SCENE 6: THE BOARDING PASS ---
.set("#scene-ticket", { opacity: 1, visibility: "visible" })
.fromTo(".boarding-pass", 
    { y: "50vh", rotationX: 45, opacity: 0 }, 
    { y: 0, rotationX: 0, opacity: 1, duration: 1.5, ease: "back.out(1.2)" }
)
.to(".boarding-pass", { scale: 1.05, duration: 3, ease: "none" })

// --- SCENE 7: THE CROSSFADE FINALE ---
.set("#scene-finale", { opacity: 1, visibility: "visible" }, "-=1")
.to(".boarding-pass", { 
    scale: 30, 
    opacity: 0, 
    duration: 2.5, 
    ease: "power2.in",
    // AUDIO SYNC 5: Taylor Swift "Love Story" drops for the grand finale
    onStart: () => {
        audioCloser.pause(); // Fade out the flight track
        audioRomeo.currentTime = 0;
        audioRomeo.play();
    }
})
.set("#scene-ticket", { visibility: "hidden" })
.to(".lantern", { y: "-150vh", opacity: 0.9, duration: 5, stagger: 0.4, ease: "power1.out" }, "-=1.5")
.to(".glass-card", { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }, "-=3.5");