// let age = 29;
// if (age >= 30) {
//     console.log('Ok');
// } else {
//     console.log('Not ok');
// }

// let age = 1;
// if (age < 0) {
//     console.log('Không hợp lệ');
// } else if (age < 5) {
//     console.log('Trẻ em');
// } else if (age < 15) {
//     console.log('Trẻ dưới vị thành niên');
// } else if (age < 25) {
//     console.log('Thanh niên');
// } else {
//     console.log('Trung niên');
// }

// let username = 'a';
// let password = 'b';
// if (!username || !password) {
//     if (!username) {
//         console.log('Nhập username');
//     } else {
//         console.log('Nhập password');
//     }
// } else {
//     console.log('Hợp lệ');
// }

//Ví dụ: Tính lương thực nhận của nhân viên (Sau khi trừ thuế)
// - lương <= 5tr -> 0%
// - 5tr > lương <= 15tr -> 3%
// - 15tr > lương <= 25tr -> 5%
// lương > 25tr -> 7%
let salary = 7500000;
let taxRate;
let income;

const THRESHOLD_1 = 5000000;
const THRESHOLD_2 = 15000000;
const THRESHOLD_3 = 25000000;

const TAX_RATE_1 = 0;
const TAX_RATE_2 = 3;
const TAX_RATE_3 = 5;
const TAX_RATE_4 = 7;

if (salary < 0) {
    console.log('Không hợp lệ');
}
else if (salary <= THRESHOLD_1) {
    taxRate = TAX_RATE_1;
} else if (salary <= THRESHOLD_2) {
    taxRate = TAX_RATE_2;
} else if (salary <= THRESHOLD_3) {
    taxRate = TAX_RATE_3;
} else {
    taxRate = TAX_RATE_4;
}

if (taxRate) {
    income = salary - salary * taxRate / 100;
    console.log(income);
}

/**
 * Tính tổng tiền đơn hàng sau khi áp dụng mã giảm giá và thuế VAT.
 * Lưu ý: Mã giảm giá chỉ áp dụng trên giá gốc trước thuế.
 *
 * @param {number} subtotal - Tổng tiền hàng trước thuế (đơn vị: VND, phải >= 0).
 * @param {number} [discountPercent=0] - Phần trăm giảm giá (từ 0 đến 100). Mặc định là 0.
 * @param {boolean} [includeVat=true] - Có cộng thêm 8% thuế VAT hay không.
 * @returns {number} Số tiền cuối cùng khách cần thanh toán (đã làm tròn).
 * @throws {Error} Ném lỗi nếu `subtotal` âm hoặc `discountPercent` nằm ngoài khoảng 0-100.
 *
 * @example
 * // Đơn hàng 100.000đ, giảm 10%, có tính VAT 8% -> 97.200đ
 * calculateFinalPrice(100000, 10, true);
 */
function calculateFinalPrice(subtotal, discountPercent = 0, includeVat = true) {
    if (subtotal < 0) {
        throw new Error('Tổng tiền hàng không được âm.');
    }
    if (discountPercent < 0 || discountPercent > 100) {
        throw new Error('Phần trăm giảm giá phải từ 0 đến 100.');
    }

    const discounted = subtotal * (1 - discountPercent / 100);
    const finalAmount = includeVat ? discounted * 1.08 : discounted;

    return Math.round(finalAmount);
}

calculateFinalPrice()

//switch case
//for, while, do while