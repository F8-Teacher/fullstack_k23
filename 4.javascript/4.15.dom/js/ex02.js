// const box = document.querySelector('.box');

//1. innerHTML -> Lấy toàn bộ nội dung bên trong của thẻ html (Bao gồm cả các thẻ html bên trong nó)

//2. innerText -> Lấy toàn bộ nội dung bên trong của thẻ html (Loại bỏ các thẻ html và chỉ trả về text)

//3. textContent -> Giống innerText, giữ nguyên khoảng trắng

//4. outerHTML -> Giống innerHTML + phần tử đang truy cập

// console.log(box.innerHTML);
// console.log(box.outerHTML);

// box.outerHTML = `<i>Học DOM không khó</i>`

// box.innerHTML = '';

// box.remove();

//Thuộc tính
//tenphantu.tenthuoctinh
const img = document.querySelector('img');
// console.log(img.id);
// console.log(img.src);
// console.log(img.width);
// console.log(img.height);
// console.log(img.alt);
// console.log(img.title);
// console.log(img.className);


// img.src = 'https://google.vn/abc.jpg';

// console.log(img.getAttribute('data-abc'));
// img.setAttribute('data-abc', 'ahihi');

// img.removeAttribute('alt');

//dataset
// console.log(img.dataset.abc); //data-abc
img.dataset.index = 1;
img.dataset.animationTimingFunction = 'linear'; //data-animation-timing-function

delete img.dataset.abc;

img.dataset.count++;