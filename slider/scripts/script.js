// сделать общий forEach +
// при обновлении задачи должен быть активен первый кружок по умолчанию +
// при перелистывании не меняются кружки +

const root = document.querySelector('#root');
let slideIndex = 0;
const images = [
  'https://www.vinterier.ru/pictures/shop/krasivyiy-peiyzag-kartina-maslom-40x30.jpg',
  'https://kartin.papik.pro/uploads/posts/2023-07/thumbs/1688461053_kartin-papik-pro-p-kartinki-priroda-leto-krasivie-v-khoroshem-56.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Altdorfer-Donau.jpg/220px-Altdorfer-Donau.jpg',
  'https://images.ctfassets.net/hrltx12pl8hq/a2hkMAaruSQ8haQZ4rBL9/8ff4a6f289b9ca3f4e6474f29793a74a/nature-image-for-website.jpg?fit=fill&w=600&h=400',
];
const frame = document.createElement('div');
const cards = document.createElement('div');
const triggers = document.createElement('div');
const leftBtn = document.createElement('button');
const rightBtn = document.createElement('button');
const rounds = document.createElement('div');

triggers.append(leftBtn, rightBtn);
frame.append(cards, triggers, rounds);
root.append(frame);

frame.classList.add('frame');
cards.classList.add('cards');
triggers.classList.add('triggers');
rounds.classList.add('rounds');

leftBtn.textContent = '<';
rightBtn.textContent = '>';

function createBtn(ind) {
  const button = document.createElement('button');
  rounds.append(button);
  button.addEventListener('click', () => {
    slideIndex = ind;
    cards.style.left = `${-500 * slideIndex}px`;
    const allButtons = document.querySelectorAll('.rounds>button');
    allButtons.forEach((btn) => {
      btn.classList.remove('active');
    });
    button.classList.add('active');
  });
}

images.forEach((image, ind) => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.style.backgroundImage = `url("${image}")`;
  cards.append(card);
  createBtn(ind);
});

function changeByScrollActiveBtn(slideIndex) {
  const allButtons = document.querySelectorAll('.rounds>button');
  allButtons.forEach((btn) => {
    btn.classList.remove('active');
  });
  allButtons[slideIndex].classList.add('active');
}

rightBtn.addEventListener('click', () => {
  if (slideIndex < images.length - 1) {
    slideIndex++;
    cards.style.left = `${-500 * slideIndex}px`;
    changeByScrollActiveBtn(slideIndex);
  }
});
leftBtn.addEventListener('click', () => {
  if (slideIndex !== 0) {
    slideIndex--;
    cards.style.left = `${-500 * slideIndex}px`;
    changeByScrollActiveBtn(slideIndex);
  }
});

window.addEventListener('load', () => {
  const firstBtn = document.querySelector('.rounds>button');
  firstBtn.classList.add('active');
});
