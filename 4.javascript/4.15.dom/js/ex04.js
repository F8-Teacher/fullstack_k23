// const box = document.querySelector('.box');
// const btn = document.querySelector('.btn');
// const btn2 = document.querySelector('.btn-2');
// // console.log(btn.style);
// btn.addEventListener('click', () => {
//     // box.style.color = 'red';
//     // box.style.backgroundColor = 'yellow';
//     // box.style.fontStyle = 'italic';
//     // Object.assign(box.style, {
//     //     color: 'red',
//     //     backgroundColor: 'yellow',
//     //     fontStyle: 'italic'
//     // })
//     // const css = {
//     //     color: 'red',
//     //     backgroundColor: 'yellow',
//     //     fontStyle: 'italic'
//     // }
//     // box.style = {
//     //     ...box.style,
//     //     ...css
//     // }
//     box.classList.add('active');
// })
// btn2.addEventListener('click', () => {
//     box.style.color = null;
// });

// const items = document.querySelectorAll('ul li');
// items.forEach((item) => {
//     item.addEventListener('click', () => {
//         console.log(item);
//     })
// })
// for (let i = 0; i < items.length; i++) {
//     items[i].addEventListener('click', () => {
//         console.log(items[i]);
//     });
// }

// const btn = document.querySelector('button');
// btn.addEventListener('click', function (e) {
//     console.log(e.target);
//     console.log(this);
// })

//Dynamic html

// const items = document.querySelectorAll('ul li');
// items.forEach((item) => {
//     item.addEventListener('click', () => {
//         item.style.color = 'red';
//     })
// });

// const btn = document.querySelector('button');
// const ul = document.querySelector('ul');
// btn.addEventListener('click', () => {
//     ul.innerHTML += `<li>New Item</li>`;

//     const items = document.querySelectorAll('ul li');
//     items.forEach((item) => {
//         item.addEventListener('click', () => {
//             item.style.color = 'red';
//         })
//     });

// })

//Dùng event.target giải quyết bài toán dynamic html
const btn = document.querySelector('button');
const ul = document.querySelector('ul');

ul.addEventListener('click', (e) => {
    if (e.target.localName === 'li') {
        e.target.style.color = 'red';
    }
});

btn.addEventListener('click', () => {
    ul.innerHTML += `<li>New Item</li>`;
})