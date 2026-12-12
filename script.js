// Tilak qo'shish funksiyasi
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
}

// Sahifa yuklanganda saqlangan tilaklarni ko'rsatish (oddiy holat)
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sahifa to'liq yuklandi.");
});
