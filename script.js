// 1. VAQTNI YANGILASH
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    
    document.getElementById('current-time').textContent = timeString;
}

// Vaqtni har soniyada yangilab turish
setInterval(updateTime, 1000);
updateTime(); // Dastlabki marta darhol chiqarish uchun

// 2. QOR TOMCHILARINI YARATISH
document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.getElementById('snow');
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';
        
        // Random joylashish va o'lcham
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
        
        snowContainer.appendChild(snowflake);
    }
});

// 3. TILAK QO'SHISH
function addWish() {
    const input = document.getElementById('wishInput');
    const list = document.getElementById('wishList');
    const text = input.value.trim();

    if (text === "") {
        alert("Iltimos, tilakni yozing!");
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;
    list.appendChild(li);
    input.value = "";
    
    // Sahifa pastga avtomatik siljishi
    li.scrollIntoView({ behavior: 'smooth' });
}
