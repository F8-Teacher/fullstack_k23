// const email = 'hoangan.web@gmail.com';
// //Viết chương trình để lấy được username của email bất kỳ
// let username = email.slice(0, email.indexOf('@'))
// console.log(username);

//Chuẩn hóa tên
// let fullname = 'nguyễn trần  duy thắng';
//Chuẩn hóa: Tạ Hoàng An

//Tách đoạn: Tách chuỗi thành 3 phần
// - Phần 1: Từ đầu đến vị trí cần xử lý
// - Phần 2: Vị trí cần xử lý
// - Phần 3: Phần còn lại

// fullname = fullname.charAt(0).toUpperCase() + fullname.slice(1);
// for (let i = 1; i < fullname.length; i++) {
//     const char = fullname.charAt(i);
//     const charNext = fullname.charAt(i + 1);
//     if (char === ' ' && charNext !== ' ') {
//         const pos = i + 1;
//         fullname = fullname.slice(0, pos) + fullname.charAt(pos).toUpperCase() + fullname.slice(pos + 1);
//     }
// }
// console.log(fullname);

// const result = fullname.split(' ').map(val => {
//     return val.charAt(0).toUpperCase() + val.slice(1)
// }).join(' ');
// console.log(result);

let content = `Học lập trình không khó. Học lập trình không khó. Học lập trình không khó. Học lập trình không khó. Học lập trình không khó. Học lập trình không khó.`;

let keyword = 'k';

let lowerContent = content.toLowerCase();
let lowerKeyword = keyword.toLowerCase();
let result = '';
for (let i = 0; i < content.length; i++) {
    if (lowerContent.slice(i, i + keyword.length) === lowerKeyword) {
        result += '<span>' + content.slice(i, i + keyword.length) + '</span>';
        i += keyword.length - 1;
    } else {
        result += content.charAt(i);
    }
}
document.body.innerHTML = `<h3>${result}</h3>`;

// let newContent = "";


// let pos = content.toLowerCase().indexOf(keyword.toLowerCase());

// while (pos !== -1) {
//     newContent += content.slice(0, pos) + `<span>${content.slice(pos, pos + keyword.length)}</span>`;

//     content = content.slice(pos + keyword.length);

//     pos = content.toLowerCase().indexOf(keyword.toLowerCase());
// }

// newContent += content;

// document.body.innerHTML = `<h3>${newContent}</h3>`

//Ví dụ: Kiểm tra độ mạnh / yếu mật khẩu
// - >= 8 ký tự
// - Có ít nhất 1 chữ hoa
// - Có ít nhất 1 chữ thường
// - Có ít nhất 1 chữ số
// - Có ít nhất 1 ký tự đặc biệt: !@#$%^&*()

// const isStrengthPassword = (password) => {
//     if (password.length < 8) {
//         return false;
//     }

//     let isUpper = false;
//     let isLower = false;
//     let isNumber = false;
//     let isSymbol = false;

//     let symbol = `!@#$%^&*()`;

//     for (let i = 0; i < password.length; i++) {
//         const char = password.charAt(i);
//         if (char >= 'A' && char <= 'Z') {
//             isUpper = true;
//         }
//         if (char >= 'a' && char <= 'z') {
//             isLower = true;
//         }
//         if (char >= '0' && char <= '9') {
//             isNumber = true;
//         }

//         if (symbol.includes(char)) {
//             isSymbol = true;
//         }
//     }

//     return isUpper && isLower && isNumber && isSymbol;
// }

// console.log(isStrengthPassword('Hoangan@sfsfsf'));

//Lưu ý:
// - time
// - memory