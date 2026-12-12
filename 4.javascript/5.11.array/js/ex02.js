// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
// console.log(myArr.length);
// myArr.length = 2;

// console.log(myArr);

// const newArr = myArr.concat([1, 2, 3], ['A', 'B', 'C']);
// console.log(newArr);

// const newArr = myArr.concat('Item 5');
// console.log(newArr);
// console.log(myArr);

// console.log(myArr.includes('Item 2'));

// const myString = 'Tạ Hoàng An';
// // const firstWord = myString.split(' ')[0];
// const firstWord = myString.split(' ').at(-1); //Chaining
// console.log(firstWord);

// console.log(myArr.slice(-2));

// const result = myArr.fill('F8');
// console.log(myArr);
// console.log(result);

// console.log(result === myArr);

// const result = myArr.unshift('Value 1', 'Value 2');
// console.log(myArr);
// console.log(result);

// const result = myArr.splice(1, 0, 'A', 'B', 'C');
// console.log(myArr);

// const result = myArr.reverse();
// console.log(myArr);
// console.log(result);
// console.log(myArr === result);

//Ví dụ: Đảo ngược số
// const number = 52938;
//Các bước: 
//1. Chuyển về chuỗi
//2. Tắt thành mảng
//3. Đảo ngược mảng
//4. Nối về chuỗi
//5. Ép kiểu về số
// let result = +(number.toString().split('').reverse().join(''));
// console.log(result);

//Bài tập: Cho trước 1 mảng
// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 2', 'Item 4', 'Item 1']
// //Yêu cầu: Lọc trùng mảng này để tạo ra 1 mảng có các phần tử không trùng nhau
// const newArr = [];
// for (const value of myArr) {
//     if (!newArr.includes(value)) {
//         newArr.push(value);
//     }
// }
// console.log(newArr);

// const users = [
//     'Tạ Hoàng An',
//     'Nguyễn Văn Dũng',
//     'Xuân Tùng',
//     'Quốc Văn',
//     'Nguyễn Hoàng Anh'
// ];
// let keyword = 'an';

// const found = [];
// for (const user of users) {
//     if (user.toLowerCase().includes(keyword.toLowerCase())) {
//         found.push(user);
//     }
// }
// console.log(found);

//Sắp xếp nổi bọt
// - So sánh từng phần tử với các phần tử phía sau nó
// - Tìm điều kiện sai -> đổi chỗ
// const numbers = [5, 2, 9, -1, 8];
// for (let i = 0; i < numbers.length - 1; i++) {
//     // console.log(`====Phần tử: ${numbers[i]}===`);
//     for (let j = i + 1; j < numbers.length; j++) {
//         // console.log(`So sánh ${numbers[i]} với ${numbers[j]}`);
//         if (numbers[i] < numbers[j]) {
//             let temp = numbers[i];
//             numbers[i] = numbers[j];
//             numbers[j] = temp;
//         }
//     }
// }
// console.log(numbers);

// const names = ['Dung', 'An', 'Vuong', 'Hung'];
// const result = names.sort();
// console.log(names);
// console.log(result);

// console.log(names === result);

// const numbers = [5, 100, 2, 9, 10, -1, 8];
// numbers.sort((a, b) => {
//     //Nếu return về số âm -> a đứng trước b
//     //Nếu return về số dương -> a đứng sau b
//     //Nếu return về số 0 -> Không đổi

//     // if (a > b) {
//     //     return -1000;
//     // }

//     return b - a;

// });
// console.log(numbers);

//Bài tập: Sắp xếp tăng dần theo tên mảng sau
// const customers = [
//     'Nguyễn Văn Dũng',
//     'Xuân Tùng',
//     'Tạ Hoàng An',
//     'Quốc Văn',
//     'Tạ Văn Ân',
//     'Nguyễn Văn Ánh',
//     'Nguyễn Hoàng Anh'
// ];

//Output:
/*
[
    'Tạ Hoàng An',
    'Nguyễn Hoàng Anh'
    'Nguyễn Văn Dũng',
    'Xuân Tùng',
    'Quốc Văn',
]
*/

// const getFirstName = (fullname) => fullname.split(' ').at(-1);

// customers.sort((a, b) => {
//     if (getFirstName(a).localeCompare(getFirstName(b), 'vi', {
//         sensitivity: 'base'
//     }) < 0) {
//         return -1;
//     }
// })
// console.log(customers);


// const myArr = [[1, 2], [3, 4], [[5, 6]], [[[[[[[10]]]]]]]]; //[1,2,3,4]
// const result = myArr.flat(Infinity);
// console.log(result);

// const number = [1, 2, [3, [4, [5, [6]]]], [[[[[[[[[[20]]]]]]]]]]];

// const flatArray = (arr) => {
//     let output = [];
//     for (const value of arr) {
//         if (!Array.isArray(value)) {
//             output.push(value);
//         } else {
//             const sub = flatArray(value);
//             output = output.concat(sub);
//         }
//     }
//     return output;
// }

// const result = flatArray(number);
// console.log(result);

// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
// myArr.forEach((value, index) => {
//     console.log(value, index);
// })

// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
// const result = myArr.map((value, index) => {
//     console.log(value, index);
//     return `${index + 1}. ${value}`;
// });
// console.log(result);

//Ví dụ: Cho trước 1 mảng numbers, tạo ra 1 mảng mới nếu là số chẵn thì bình phương, số lẻ giữ nguyên
// const number = [1, 2, 3, 4, 5, 6];
// const newNumber = number.map(val => {
//     if (val % 2 === 0) {
//         return val * val;
//     }
//     return val;
// })
// console.log(newNumber);

// const numbers = [2, 9, 3, 8, 4];
// const result = numbers.findLast((value, index) => {
//     return value % 2 === 0;
//     // return index;
// });
// console.log(result);

const myArr = [
    [
        'An',
        'an@gmail.com'
    ],
    [
        'Dũng',
        'an@fullstack.edu.vn'
    ],
    [
        'Đạt',
        'an@yahoo.com'
    ]
]

//Yêu cầu: Tìm phần tử đầu tiên có chứa an@fullstack.edu.vn

const result = myArr.find(val => {
    // console.log(val);
    return val.find(val => val.includes('edu.vn'));
});
console.log(result);
