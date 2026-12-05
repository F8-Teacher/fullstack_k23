/*
for (giatrikhoitao; dieukienchay; buocnhay) {
    Code
}
*/
//1. For tăng
// for (let i = 1; i <= 10; i++) {
//     console.log("Lần lặp thứ: " + i);
// }
//2. For giảm
// for (let i = 10; i >= 1; i--) {
//     console.log("Lần lặp thứ: " + i);
// }
//3. Vòng lặp lồng nhau
// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         for (let k = 1; k <= 5; k++) {
//             console.log("i = " + i + ", j = " + j, ', k = ' + k);
//         }
//     }
// }

//Từ khóa break, continue
// - break: Thoát vòng lặp
// - continue: Bỏ qua lần lặp
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
//     if (i === 5) {
//         i = 10;
//     }
// }

// for (let i = 1; i <= 10; i++) {
//     // if (i === 5) {
//     //     continue;
//     // }

//     if (i !== 5) {
//         console.log(i);
//     }
// }

//Ví dụ: Tính tổng các số nguyên từ 1 đến n
//total = 1 + 2 + 3 + ... + n
// let n = 10;
// let total = 0;
// for (let i = 1; i <= n; i++) {
//     // total = total + i;
//     total += i;
// }
// console.log(total);

//Bài tập: Tính tổng các số chẵn từ 1 đến n
// let n = 10;
// let total = 0;
// for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0) {
//         total += i;
//     }
// }
// console.log(total);

//Bài tập: Tính giá trị biểu thức sau
//total = 1 + 1*2 + 1*2*3 + ... + 1*2*3*4*...*n

// let n = 5; //1 + 1*2 + 1*2*3 + 1*2*3*4 + 1*2*3*4*5
// //Gợi ý: Tính i!
// let temp = 1;
// let total = 0;
// for (let i = 1; i <= n; i++) {
//     temp *= i;
//     total += temp;
// }
// console.log(total);

//Ví dụ: Kiểm tra số nguyên tố
// - Số nguyên
// - Lớn hơn 1
// - CHỈ chia hết cho 1 và chính nó

// let n = 6;
// let isPrime = true; //Giả định ban đầu nó đúng
// if (n % 1 !== 0 || n <= 1) {
//     isPrime = false;
// } else {
//     //Kiểm tra xem từ 2 đến n - 1 => n có chia hết cho số nào nữa không?
//     for (let i = 2; i < n; i++) {
//         if (n % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
// }

// if (isPrime) {
//     console.log(n + ' là số nguyên tố');
// } else {
//     console.log(n + ' không phải số nguyên tố');
// }

//Kỹ thuật đặt cờ hiệu (Cắm cờ)