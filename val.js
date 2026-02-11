const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainGif = document.getElementById('main-gif');
const mainText = document.getElementById('main-text');
const subText = document.getElementById('sub-text');

let yesSize = 1;
let noClicks = 0;

const phrases = [
    "No", "Are you sure? 🥺", "Really sure??", "Think about it!", 
    "Last chance!", "Surely not?", "You might regret this!", 
    "Give it another thought!", "Are you absolutely sure?", 
    "This could be a mistake!", "Have a heart!", 
    "Don't be so cold!", "Change of mind?", "Is that your final answer?", 
    "You're breaking my heart ;("
];

// Handle No Button
noBtn.addEventListener('click', () => {
    noClicks++;
    
    // Change "No" text
    noBtn.textContent = phrases[Math.min(noClicks, phrases.length - 1)];
    
    // Make "Yes" button bigger
    yesSize += 0.4;
    yesBtn.style.transform = `scale(${yesSize})`;
    
    // Move "No" button slightly away
    const x = Math.random() * 20 - 10;
    const y = Math.random() * 20 - 10;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Handle Yes Button
yesBtn.addEventListener('click', () => {
    mainText.innerHTML = "YAY! I knew you'd say yes! ❤️";
    subText.innerHTML = "See you on the 14th!";
    mainGif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcm5mZzRyc2p6ZzRyc2p6ZzRyc2p6ZzRyc2p6ZzRyc2p6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5R2OInE4/giphy.gif";
    
    document.querySelector('.btn-group').style.display = 'none';
    createExplosion(); // Extra flair
});

// Create floating background hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);