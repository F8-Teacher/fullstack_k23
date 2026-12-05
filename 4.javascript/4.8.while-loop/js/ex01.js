// let i = 1;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }

//Cách hoạt động:
//1. Kiểm tra điều kiện
//2. Nếu đúng -> Chạy -> quay lại kiểm tra -> ....
//3. Nếu sai -> Không chạy vòng lặp

// let i = 100;
// do {
//     console.log(i);
//     i++;
// } while (i <= 10)

/*
1. Chạy vòng lặp trước
2. Quay lại kiểm tra
3. Nếu đúng chạy tiếp
4. Nếu sai thì thoát vòng lặp
*/

//Ví dụ: Cho trước 1 số tiền, cần chia đôi số tiền đó còn lại bao nhiêu lại chia đôi tiếp. Đến khi nào chia được nữa thì thôi.
//Cần tính: Chia được bao nhiêu lần thì hết tiền
// let blance = 525360;
// let count = 0; //Đếm
// while (blance % 2 === 0) {
//     count++;
//     blance = blance / 2;
// }
// console.log(count);

//Ví dụ: Đảo ngược số nguyên (Không dùng chuỗi)
// let number = 52638; //83625
// let result = 0;
// while (number > 0) {
//     let temp = number % 10;
//     number = (number - temp) / 10;
//     result = result * 10 + temp;
// }
// console.log(result);


//1,2,3 --> 123
//1 * 10 = 10 
//10 + 2 = 12
//12 * 10 = 120
//120 + 3 = 123

//Bài tập logic
let a = 20;
let b = 15;
let c = 30;
let max;

//Yêu cầu: Viết chương trình tìm số lớn nhất trong 3 số a,b,c sau đó gán vào biến max
max = a;
if (max < b) {
    max = b;
}
if (max < c) {
    max = c;
}
console.log(max);
//=> Kỹ thuật đặt lính canh