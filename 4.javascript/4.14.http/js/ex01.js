//Gửi request từ JS lên server
//Thông qua trình duyệt -> gửi lên server -> trả về trình duyệt
//Phải sử dụng các web api của trình duyệt (tác vụ bất đồng bộ)

// - XHR = XMLHttpRequest -> Tồn tại cả đồng bộ, bất đồng bộ
// - fetch() -> Bất đồng bộ, mặc định trả về 1 promise

//HTTP Request
//- URL
//- Method: GET, POST, PUT, PATCH, DELETE
//- Body: GET, HEAD không có body
//- Headers: Thông tin đi kèm ngoài body để gửi lên server

// fetch('https://dummyjson.com/products/add', {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ title: 'BMW Pencil', })
// }).then(response => {
//     return response.json();
// }).then(data => {
//     console.log(data);
// });

class AppError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
    }
}

const createProduct = async () => {
    try {
        const response = await fetch('https://dummyjson1.com/products/add1', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title: 'BMW Pencil', })
        });
        if (!response.ok) {
            //Xử lý lỗi tại đây
            throw new AppError("Đã có lỗi xảy ra liên quan đến status từ server", response.status);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        const status = error.status || 500;
        console.log('Không thành công');
        console.log(`Message: ${error.message}`);
        console.log(`Status: ${status}`);
    }
}
createProduct();