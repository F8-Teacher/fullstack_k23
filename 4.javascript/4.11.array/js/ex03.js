// const myArr = [
//     1, 2, 3, 4, 5
// ]

// const index = myArr.findIndex(val => val % 2 === 0);

// myArr.splice(index, 1);

// console.log(myArr);

//Bài toán: Kiểm tra mảng sau có số chẵn không?
// const numbers = [1, 2, 11, 5, 7];
// const result = numbers.every((val) => val % 2 !== 0);
// console.log(result);

// const numbers = [5, 10, 15, 20, 25, 30];
// const result = numbers.reduce((acc, value, index) => {
//     console.log(`acc: ${acc}`, `value: ${value}`, `index: ${index}`);
//     return value + acc
// }, 0);

// console.log(result);

//Tìm max
// const numbers = [5, 2, 9, -1, 3];
// const result = numbers.reduce((acc, cur) => {
//     if (acc < cur) {
//         return cur;
//     }
//     return acc;
// });
// console.log(result);

// const result = numbers.reduce((acc, cur) => acc < cur ? cur : acc);
// console.log(result);

//Lọc trùng
// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 2', 'Item 4', 'Item 1'];
// const uniqueArr = myArr.reduce((acc, cur) => {
//     if (!acc.includes(cur)) {
//         acc.push(cur);
//     }
//     return acc;
// }, []);

// console.log(uniqueArr);

//Bài tập: Lọc trùng mảng sau. Yêu cầu dùng filter()
// const myArr = ['Item 1', 'Item 2', 'Item 3', 'Item 2', 'Item 4', 'Item 1'];

// const uniqueArr = myArr.filter((val, index) => {
//     return myArr.indexOf(val) === index;
// });
// console.log(uniqueArr);

//Bài tập 2: Chunking array
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(numbers);

// const size = 2;
//Output: [[1,2], [3,4], [5,6], [7,8], [9]]
//Yêu cầu: Dùng reduce

//[1,2] -> Index 0 -> 2
//[3,4] -> Index 2 -> 4

// const result = numbers.reduce((acc, cur, index) => {
//     if (index % size === 0) {
//         const sub = numbers.slice(index, index + size);
//         acc.push(sub);
//     }
//     return acc;
// }, []);
// console.log(result);


// const compareArray = (arr1, arr2) => {
//     //1. Kiểm tra length
//     if (arr1.length !== arr2.length) {
//         return false;
//     }
//     //2. Duyệt qua từng phần tử của mảng 1 -> So sánh với từng phần tử mảng 2 (So sánh tương ứng index)
//     // return arr1.every((val, index) => {
//     //     return val === arr2[index];
//     // })
//     return arr1.every((val, index) => {

//         if (Array.isArray(val) && Array.isArray(arr2[index])) {
//             return compareArray(val, arr2[index]);
//         }

//         return val === arr2[index];
//     });
// }

// const arr1 = [1, 'An', true, ['Tùng', [null]]];
// const arr2 = [1, 'An', true, ['Tùng', [null]]];

// console.log(_.isEqual(arr1, arr2));

// console.log(compareArray(arr1, arr2));

//1 === 1 -> true
//'An' === 'An' -> true
//true === true -> true
//['Tùng'] === ['Tùng'] -> false

// console.log(arr1.toString());
// const deepCopy = (arr) => {
//     let result = [];
//     for (const value of arr) {
//         if (!Array.isArray(value)) {
//             result.push(value);
//         } else {
//             result.push(deepCopy(value));
//         }
//     }
//     return result;
// }
// class MyClass { }
// const arr1 = ['An', [30], 'an@gmail.com', () => { }, Symbol('id'), MyClass];
// // const arr2 = [...arr1];
// // const arr2 = arr1.slice(0);
// // const json = JSON.stringify(arr1);
// // const arr2 = JSON.parse(json);
// const arr2 = _.cloneDeep(arr1);
// arr2[0] = 'Hoàng An';
// arr2[1][0] = 35;

// console.log(arr1);
// console.log(arr2);

//JSON
// const myArr = ['An', null, true, false];
// const json = JSON.stringify(myArr);
// const arr = JSON.parse(json);
// console.log(arr);

// const sum = (a, b) => {
//     console.log(a, b);
// }
// const values = [1, 2];
// sum(...values);

// const items = document.getElementsByTagName('li');

// [...items].forEach((val) => {
//     console.log(val);
// })

//Bài toán: [1,2,3,4,...100]

const range = Array.from(Array(100)).map((_, index) => {
    return index + 1;
});
console.log(range);

