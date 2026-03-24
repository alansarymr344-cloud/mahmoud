// Handle form submission
document.getElementById('birthdate-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const birthdateValue = document.getElementById('birthdate').value;
    if (birthdateValue) {
        const birthdate = new Date(birthdateValue);
        const today = new Date();
        const age = today.getFullYear() - birthdate.getFullYear();
        const monthDiff = today.getMonth() - birthdate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
            age--;
        }
        const daysLived = Math.floor((today - birthdate) / (1000 * 60 * 60 * 24));
        
        const personalized = document.getElementById('personalized');
        personalized.textContent = `أنتِ عمري ${age} سنة وأحبك منذ ${daysLived} يوم 💕`;
        
        document.getElementById('form-container').style.display = 'none';
        document.getElementById('romantic-container').style.display = 'block';
        // Start floating hearts
        setInterval(createHeart, 1000);
    }
});

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'absolute';
    heart.style.fontSize = '2em';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.animation = 'floatUp 5s linear';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// CSS animation for floating hearts
const style = document.createElement('style');
style.textContent = `
@keyframes floatUp {
    to {
        transform: translateY(-100vh);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);