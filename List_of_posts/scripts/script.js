// 1. validation for switchers < > +
// 2. localStorage +
// 3. loading +
// 4**. dynamic search {title, body}

const postContainer = document.getElementById('postsContainer');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rigthBtn');

let postId = JSON.parse(localStorage.getItem('postId')) || 1;
const BASE_URL = 'https://jsonplaceholder.typicode.com';

window.addEventListener('load', async (event) => {
  event.preventDefault();
  const posts = await getAllPost();
  const post = await getPost(postId);
  render(post);
  if (post.id === posts.length) {
    blockBtn(rightBtn);
  }
  if (postId === 1) {
    blockBtn(leftBtn);
  }
});

// searchInput.addEventListener('input', async (event) => {
//   const posts = await getAllPost();
//   const filteredPostsBySearch = posts.filter((post) => {
//     if (post.title.includes(event.target.value) || post.body.includes(event.target.value))
//       return post;
//   });
//   render(filteredPostsBySearch);
// });

async function getPost(id) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`);
    if (!response.ok) {
      throw new Error('Faild to fetch post');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}
async function getAllPost() {
  try {
    const response = await fetch(`${BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error('Faild to fetch post');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

function render(post) {
  postContainer.innerHTML = '';
  // if (Array.isArray(post)) {
  //   post.forEach((post) => {
  //     const postContent = document.createElement('p');
  //     postContent.innerHTML = `<span class="postId">${post.id}&nbsp;</span>
  // <div>
  //  <p class="postTitle">${post.title}</p>
  //       <p class="postBody">
  //         ${post.body}
  //       </p></div>
  //      `;
  //     postContainer.append(postContent);
  //   });
  // } else {
  const postContent = document.createElement('p');
  postContent.innerHTML = `<span class="postId">${post.id}&nbsp;</span>
  <div>
   <p class="postTitle">${post.title}</p>
        <p class="postBody">
          ${post.body}
        </p></div>
       `;
  postContainer.append(postContent);
  // }
}

function blockBtn(btn) {
  btn.disabled = true;
}
function unBlockBtn(btn) {
  btn.disabled = false;
}

function loading() {
  postContainer.innerHTML = `<span class="loader"></span>`;
}

leftBtn.addEventListener('click', async () => {
  blockBtn(leftBtn);
  loading();
  const post = await getPost(postId - 1);
  postId = post.id;
  localStorage.setItem('postId', JSON.stringify(post.id));
  render(post);
  unBlockBtn(rightBtn);
  unBlockBtn(leftBtn);
  if (postId === 1) {
    blockBtn(leftBtn);
  }
});

rightBtn.addEventListener('click', async () => {
  blockBtn(rightBtn);
  loading();
  const posts = await getAllPost();
  const post = await getPost(postId + 1);
  postId = post.id;
  localStorage.setItem('postId', JSON.stringify(post.id));
  render(post);
  unBlockBtn(rightBtn);
  unBlockBtn(leftBtn);
  if (post.id === posts.length) {
    blockBtn(rightBtn);
  }
});
