// console.dir(document)
// document.body.children[0].innerHTML = 'Học DOM';

// const ul = document.createElement('ul');
// const li = document.createElement('li');
// li.innerText = 'Hello anh em';
// ul.append(li);

// document.body.append(ul);

// const title = document.getElementById('title');
// console.log(title);

// const titleList = document.getElementsByClassName('sub-title');
// console.log(titleList);

// titleList[1].innerHTML = 'Ok chưa?';

// const titleList = document.getElementsByTagName('h2');
// console.log(titleList);

// const box = document.getElementById('box');
// const h2List = box.getElementsByTagName('h2');
// console.log(h2List[0].innerText);

// const h2List = document.querySelectorAll('#box h2');
// console.log(h2List);

// document.title = 'F8 - Fullstack';

// console.log(document['login-form'].email.value);

// const btn = document.querySelector('.btn');

// btn.onclick = function () {
//     //Logic
//     console.log('Clicked 1');
// }

// btn.onclick = function () {
//     //Logic
//     console.log('Clicked 2');
// }

// btn.addEventListener('click', function () {
//     console.log('Clicked 1');
// })

// btn.addEventListener('click', function () {
//     console.log('Clicked 2');
// })

// const btn = document.querySelector('.btn');
// const btn2 = document.querySelector('.btn-2');

// let count = 0;

// const handleClick = function () {
//     console.log(++count);
// }

// btn.addEventListener('click', handleClick);

// btn2.addEventListener('click', () => {
//     console.log('Clicked 2');
//     //element.removeEventListener(event-name, listener);
//     btn.removeEventListener('click', handleClick);
// });

//Memory leak

// const input = document.querySelector('input');
// input.addEventListener('focus', () => {
//     console.log('focus');
// });
// input.addEventListener('blur', () => {
//     console.log('blur');
// });

// const form = document.querySelector('form');
// form.addEventListener('submit', (e) => {
//     //e = event object -> Mô tả thông tin của sự kiện
//     // alert('ok');
//     e.preventDefault();
//     console.log('Submit');
// })

// const box = document.querySelector('.box');
// box.addEventListener('scroll', () => {
//     console.log('scrolling');
// })

// window.addEventListener('scroll', () => {
//     console.log('body scrolling...');
// });