const root = document.querySelector('#root');
let slideIndex = 0;
const images = [
  'https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_v_lesnoj_tishi_ki200106.jpg',
  'https://images.ctfassets.net/hrltx12pl8hq/a2hkMAaruSQ8haQZ4rBL9/8ff4a6f289b9ca3f4e6474f29793a74a/nature-image-for-website.jpg?fit=fill&w=600&h=400',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Altdorfer-Donau.jpg/220px-Altdorfer-Donau.jpg',
  'https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_rannej_vesnoj_v_lesu_ki200102.jpg',
];
const data = [
  {
    id: 1,
    title: '1О компании',
    text: `11001010010101010100101ipisicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.`,
  },
  {
    id: 2,
    title: '2О компании',
    text: '2L200000000000000000000022002r adipisicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.',
  },
  {
    id: 3,
    title: '3О компании',
    text: '3Lo3030303030300303030ctetur adipisicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.',
  },
  {
    id: 4,
    title: '4О компании',
    text: '4Lo404040040404040040404040ur adipisicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.',
  },
  {
    id: 5,
    title: '5О компании',
    text: '5L500505050500505050050isicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.',
  },
  {
    id: 6,
    title: '6О компании',
    text: '660060060060600000060606006isicing elit. Quas pariatur enim in reprehenderit. Quae, itaque quaerat. Sapiente qui harum velit cum repellat nihil ratione cumque? Aperiam vel provident iusto pariatur.',
  },
];
const frame = document.createElement('div');
const cards = document.createElement('div');
const rounds = document.createElement('div');

frame.append(cards);
root.append(frame, rounds);

frame.classList.add('frame');
cards.classList.add('cards');
rounds.classList.add('rounds');

function createBtn(ind) {
  const button = document.createElement('button');
  rounds.append(button);
  button.addEventListener('click', () => {
    slideIndex = ind;
    cards.style.left = `${-500 * slideIndex}px`;
  });
}

images.forEach((image, ind) => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.style.backgroundImage = `url("${image}")`;
  cards.append(card);
  createBtn(ind);
});

window.addEventListener('load', () => {
  const allButtons = document.querySelectorAll('.rounds>button');
  allButtons.forEach((btn, idx) => {
    console.log(images[idx]);
    btn.style.backgroundImage = `url(${images[idx]})`;
    btn.style.backgroundSize = 'cover';
    btn.style.backgroundPosition = 'center';
  });
  const allCompanyButtons = document.querySelectorAll('.buttons>button');
  allCompanyButtons[0].classList.add('activeBtn');
  putText(data[0].text);
});

const company = document.querySelector('#company');
const buttonsContainer = document.createElement('div');
const textContainer = document.createElement('div');

company.append(buttonsContainer, textContainer);

buttonsContainer.classList.add('buttons');
textContainer.classList.add('textContainer');

function putText(data) {
  textContainer.textContent = '';
  const text = document.createElement('p');
  text.textContent = data;
  textContainer.append(text);
}

function removeOldClasses() {
  const allButtons = document.querySelectorAll('.buttons>button');
  allButtons.forEach((btn) => {
    btn.classList.remove('activeBtn');
  });
}

data.forEach((obj) => {
  const button = document.createElement('button');
  button.textContent = obj.title;
  buttonsContainer.append(button);
  button.addEventListener('click', () => {
    removeOldClasses();
    putText(obj.text);
    button.classList.add('activeBtn');
  });
});
