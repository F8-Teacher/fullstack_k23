// let a = 10;
// let b = 20;
// let total = a + b;

//window

// function showMessage(msg, status = 'success') {
//     console.log('Học js không khó', msg);
//     console.log(status);

// }
// showMessage('F8', undefined);

//rest parameter
// function showMessage(a, b, ...c) {
//     console.log(a, b);
//     console.log(c);
// }
// showMessage(1, 2, 3, 4, 5)
// console.log(showMessage(1, 2, 3, 4, 5));

//Hàm không có giá trị trả về (void)
//Hàm có giá trị trả về (Hàm return)
// function showMessage() {
//     return 'js';
// }

// console.log(showMessage());

// function sum(a, b) {
//     const total = a + b;
//     return (
//         total
//     );
//     //Không có tác dụng
// }
// console.log(sum(10, 20));

//declare function
// function showMessage() {
//     console.log('showMessage 1');
// }
// function showMessage() {
//     console.log('showMessage 2');
// }

// showMessage();

// function showMessage() {
//     console.log('showMessage 1');
// }

//expression function

// const showMessage = function () {
//     console.log('Học js không khó');
// }

// const hello = showMessage;

// showMessage();
// hello();

// const display = function (a, b) {
//     console.log(a);
//     //b là 1 hàm
//     if (typeof b === 'function') {
//         b();
//     }
// }

// const handler = function (val) {
//     console.log('Ok chưa?');
//     console.log(val);
// }

// const handler2 = function () {
//     handler('F8')
// }

// display(10, handler2)

// -> Hàm callback

// const funcA = function (callback) {
//     console.log('funcA');
//     callback();
// }
// const funcB = function (callback) {
//     console.log('funcB');
//     callback();
// }
// const funcC = function (callback) {
//     console.log('funcC');
//     callback();
// }

// funcA(function () {
//     funcB(function () {
//         funcC(function () {
//             console.log('ok');
//         })
//     })
// })

//Truyền 1 hàm vào 1 hàm khác thông qua tham số -> callback
//Truyền đối số cho hàm callback -> bọc 1 hàm không tham số ra ngoài

//Closure
// - Hàm con có thể truy cập vào tất cả các biến nằm ngoài phạm vi của nó
// - Các biến cục bộ trong hàm cha không bị hủy khi thực thi xong
// let count = 0;
// const counter = function () {
//     count++;
//     return count;
// }

// console.log(counter());
// console.log(counter());
// console.log(counter());

// let a = 10;
// const display = function (val) {
//     let b = 20;
//     const showMessage = function () {
//         console.log(a);
//         console.log(b);
//         console.log(val);

//     }
//     showMessage();
// }
// display('OK');

// const counter = function () {
//     let count = 0;
//     return function () {
//         count++;
//         return count;
//     }
// }
// const increment = counter();
// console.log(increment());
// console.log(increment());
// console.log(increment());

