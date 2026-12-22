// const myArr = ['An', 'Sơn', true, false, null, 12];

// console.log(myArr[1]); //Truy cập
// myArr[1] = 'Văn Sơn'; //Cập nhật
// myArr[myArr.length] = 'K23'; //Thêm phần tử (Tự lấy index cao nhất + 1)
// myArr[myArr.length] = 'Hello anh em'; //Thêm phần tử (Tự lấy index cao nhất + 1)

//Lấy số lượng
// console.log(myArr.length);

// console.log(myArr);
// const newArr = [];
// for (let i = 0; i < myArr.length; i++) {
//     if (i === 1) {
//         continue;
//     }
//     newArr[newArr.length] = myArr[i];
// }
// console.log(newArr);

//for...in
// for (const index in myArr) {
//     console.log(index, myArr[index]);
// }

//for...of
// for (const value of myArr) {
//     console.log(value);
// }

//Kiểm tra 1 biến có phải là mảng không? Array.isArray()
// console.log(Array.isArray(myArr));
// console.log(Array.isArray('ahihi'));

// console.log(myArr instanceof Array);
// console.log({} instanceof Array);

// console.log(Array.prototype);

//Ví dụ: 
// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
// //Yêu cầu: Thêm 1 giá trị vào đầu mảng -> Lưu thành 1 mảng mới
// //['New Value','Item 1', 'Item 2', 'Item 3', 'Item 4']
// const newArr = ['New Value'];
// for (const index in myArr) {
//     newArr[newArr.length] = myArr[index];
// }
// console.log(newArr);

//Bài tập: Cho trước mảng number
const numbers = [2, 5, 9, -1, 8];
//Yêu cầu:
// - Tìm giá trị lớn nhất của mảng
// - Đổi chỗ với phần tử cuối cùng
//Output: [2,5,8,-1,9]

//Hoán vị 2 biến a, b
//a = 10
//b = 5

// const numbers = [2, 5, 9, -1, 8];
// let max = numbers[0];
// let index = 0;
// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         max = numbers[i];
//         index = i;
//     }
// }
// numbers[index] = numbers[numbers.length - 1];
// numbers[numbers.length - 1] = max;

// console.log(numbers);

// const numbers = [2, 5, 9, -1, 8];
let max = numbers[0];
//Yêu cầu:
// - Tìm giá trị lớn nhất
// - Đổi chỗ với phần tử cuối cùng
for (const value of numbers) {
    if (value > max) {
        max = value;
    }
}
const maxIndex = numbers.indexOf(max);
const lastIndex = numbers.length - 1;
[numbers[maxIndex], numbers[lastIndex]] = [
    numbers[lastIndex],
    numbers[maxIndex],
];
console.log(numbers);