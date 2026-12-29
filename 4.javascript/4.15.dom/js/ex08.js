//Navigation: Từ 1 node -> Di chuyển sang node khác
// - children: Lấy tất cả element node con gần nhất
// - parentElement: Lấy element node cha gần nhất
// - nextElementSiblong: Lấy element node bên phải
// - previousElementSibling: Lấy element node bên trái

// const items = document.querySelectorAll('a');
// items.forEach((item) => {
//     item.addEventListener('click', (e) => {
//         e.preventDefault();
//         // console.log(e.target.nextElementSibling);
//         // console.log(e.target.parentElement);
//         // console.log(e.target.parentElement.previousElementSibling);
//         // console.log(e.target.nextElementSibling.children);
//         // console.log(e.target.nextElementSibling.firstElementChild);
//         // console.log(e.target.nextElementSibling.lastElementChild);
//         // console.log(e.target.parentElement.previousSibling);
//         e.target.parentElement.previousSibling.data = 'Ok chưa?';


//     });
// })

// console.dir(document);

// const ul = document.querySelector('ul');
// ul.addEventListener('click', (e) => {
//     const removeBtn = e.target.closest('.remove');
//     const li = e.target.closest('li');
//     if (removeBtn) {
//         li.remove();
//     }
// });

const ul = document.querySelector('ul');
ul.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (li) {
        const span = li.querySelector('span');
        const spanActive = document.querySelector('span.active');
        // console.log(span, spanActive, span === spanActive);
        if (spanActive && span !== spanActive) {
            spanActive.classList.remove('active');
        }

        span.classList.toggle('active');

        // if (spanActive) {
        //     spanActive.classList.remove('active');
        // }

    }
})