document.addEventListener('DOMContentLoaded', () => {
    // State
    const scenes = {
        intro: document.getElementById('scene-intro'),
        loading: document.getElementById('scene-loading'),
        countdown: document.getElementById('scene-countdown'),
        greeting: document.getElementById('scene-greeting'),
        gallery: document.getElementById('scene-gallery'),
        letter: document.getElementById('scene-letter'),
        closing: document.getElementById('scene-closing')
    };

    const audio = document.getElementById('bg-music');
    let audioStarted = false;

    // Helper: Switch Scene
    function switchScene(from, to) {
        if (scenes[from]) {
            scenes[from].classList.remove('active');
            setTimeout(() => {
                scenes[from].style.display = 'none';
            }, 800);
        }
        
        if (scenes[to]) {
            scenes[to].style.display = 'flex';
            // Small delay to allow display:flex to apply before opacity transition
            setTimeout(() => {
                scenes[to].classList.add('active');
            }, 50);
        }
    }

    // Scene 1: Intro Logic
    const cursor = document.getElementById('cursor');
    const contextMenu = document.getElementById('context-menu');
    const openBrowserBtn = document.getElementById('open-browser-btn');

    setTimeout(() => {
        // Simulate cursor movement
        cursor.style.transform = 'translate(-150px, -150px)'; // Move towards center
        
        setTimeout(() => {
            // Simulate Right Click
            contextMenu.classList.add('show');
            
            setTimeout(() => {
                // Simulate Move to "Open in Browser"
                // This is visual only, CSS hover handles the highlight
                
                setTimeout(() => {
                    // Simulate Click
                    contextMenu.classList.remove('show');
                    startLoading();
                }, 1500);
            }, 1000);
        }, 1500);
    }, 2000);

    // Scene 2: Loading Logic
    function startLoading() {
        switchScene('intro', 'loading');
        
        // Auto transition after loading bar finishes (3s + buffer)
        setTimeout(() => {
            switchScene('loading', 'countdown');
        }, 3500);
    }

    // Scene 3: Countdown Logic
    const btnCelebrate = document.getElementById('btn-celebrate');
    btnCelebrate.addEventListener('click', () => {
        playAudio();
        switchScene('countdown', 'greeting');
    });

    // Scene 4: Greeting Logic
    const btnMoments = document.getElementById('btn-moments');
    btnMoments.addEventListener('click', () => {
        switchScene('greeting', 'gallery');
    });

    // Scene 5: Gallery Logic
    const btnLoveStory = document.getElementById('btn-love-story');
    btnLoveStory.addEventListener('click', () => {
        switchScene('gallery', 'letter');
    });

    // Scene 6: Letter Logic
    const btnReadAgain = document.getElementById('btn-read-again');
    const btnFinish = document.getElementById('btn-finish');

    btnReadAgain.addEventListener('click', () => {
        // Scroll to top of letter
        document.querySelector('.letter-container').scrollTop = 0;
    });

    btnFinish.addEventListener('click', () => {
        switchScene('letter', 'closing');
    });

    // Audio Helper
    function playAudio() {
        if (!audioStarted) {
            audio.play().catch(e => console.log("Audio play failed (user interaction needed):", e));
            audioStarted = true;
        }
    }
});
