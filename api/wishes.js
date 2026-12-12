const wishes = [
  { id: 1, text: "Yangi yil barchamiz uchun omadli bo'lsin!", date: new Date().toISOString() },
  { id: 2, text: "Barcha orzularingiz ro'yobga chiqsin!", date: new Date().toISOString() },
  { id: 3, text: "Sog'lik va farovonlik tilayman!", date: new Date().toISOString() }
];

export function getWishes() {
  return wishes;
}

export function addWish(text) {
  const newWish = {
    id: wishes.length + 1,
    text: text,
    date: new Date().toISOString()
  };
  wishes.unshift(newWish); // Eng tepaga qo'shamiz
  return newWish;
}
