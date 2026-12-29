//preventDefault()

// const a = document.querySelector('a');
// a.addEventListener('click', (e) => {
//     e.preventDefault();
//     console.log(e.target.href);
// });

// a.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
//     console.log('Chuột phải');
// });

// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// })

const box = document.querySelector('.box');
const btn = document.querySelector('button');

// box.addEventListener('click', (e) => {
//     // e.stopPropagation();
//     console.log('Box clicked');
// });

// btn.addEventListener('click', (e) => {
//     e.stopPropagation();
//     console.log('Btn clicked');
// });

// document.addEventListener('click', (e) => {
//     if (!box.contains(e.target)) {
//         console.log('document');
//     }
// })

btn.addEventListener('click', (e) => {
    // console.log(e.clientX, e.clientY);
    console.log(e.target);
    console.log(e.offsetX, e.offsetY);
});

//offset -> theo event target

console.log(btn.offsetWidth);
