//arrow function
// const getMessage = () => {
//     console.log('Hello anh em');
// }
// getMessage();

// const showMessage = () => {
//     console.log('Học js không khó');
// }
// showMessage();

// const sum = (a, b) => a + b;
// console.log(sum(10, 20));

// const getUser = () => ({
//     id: 1,
//     name: 'An'
// })
// console.log(getUser());

// const showNumber = (n) => {
//     console.log(n);
//     if (n > 1) {
//         showNumber(n - 1);
//     }
// }
// showNumber(10);

//1 -> 2 -> 3

// const getTotal = (n) => {
//     if (n === 1) {
//         return 1;
//     }
//     const result = n + getTotal(n - 1);
//     return result;
// }
// console.log(getTotal(10));
//1 + 2 + 3 ... 10

//Bài tập: Áp dụng đệ quy tính tổng có số chẵn từ 1 đến n
//Lưu ý: Viết hàm có return

// const getTotal = (n) => {
//     if (n < 2) {
//         return 0;
//     }
//     if (n % 2 !== 0) {
//         n--;
//     }
//     const result = n + getTotal(n - 2);
//     return result;
// }
// console.log(getTotal(11));