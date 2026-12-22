//Literal Object
// const product = {
//     id: 1,
//     name: 'Iphone',
//     price: 2000,
//     salePrice: 1500,
//     description: 'Iphone 18 mới nhất',
//     'shipping-address': 'Hn',
//     doSomething: () => {
//         console.log('doSomething');
//     }
// }

//Truy cập
// console.log(product.price);
// console.log(product['description']);

// product.name = 'Iphone 18';
// product.spec = 'abc';
// product.doSomething();

// delete product.doSomething;

// console.log(product);
// console.log(product["shipping-address"]);


//Lấy danh sách key
// for (const key in product) {
//     console.log(product[key]);
// }

//Gộp object
// const obj1 = {
//     id: 1,
//     name: 'An'
// }
// const obj2 = {
//     address: 'Hn',
//     age: 34
// }
// const obj3 = {}
// for (const key in obj1) {
//     obj3[key] = obj1[key];
// }
// for (const key in obj2) {
//     obj3[key] = obj2[key];
// }
// console.log(obj3);

// const product = {
//     id: 1,
//     name: 'Iphone',
//     price: 2000,
//     salePrice: 1500,
//     description: 'Iphone 18 mới nhất',
// }

// Object.keys(product).forEach((key) => {
//     console.log(product[key]);
// })

// const error = {}
// let check = false;
// for (const key in error) {
//     check = true;
//     break;
// }
// console.log(check);

// if (Object.keys(error).length) {
//     console.log('có');
// } else {
//     console.log('không');

// }

// const product = {
//     id: 1,
//     name: 'Iphone',
//     price: 2000,
//     salePrice: 1500,
//     description: 'Iphone 18 mới nhất',
// }
// console.log(Object.entries(product));

// const entries = [
//     [
//         'id',
//         1
//     ],
//     [
//         'name',
//         'An'
//     ],
//     [
//         'email',
//         'an@gmail.com'
//     ]
// ];
// const obj = Object.fromEntries(entries);
// console.log(obj);

// const form = document.querySelector('form');
// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const formData = new FormData(form);
//     // const name = formData.get('name');
//     // const email = formData.get('email');
//     // console.log(name, email);
//     const data = Object.fromEntries(formData.entries());
//     console.log(data);

// })

// const errors = [
//     {
//         code: "too_small",
//         minimum: 3,
//         type: "string",
//         inclusive: true,
//         exact: false,
//         message: "Username must be at least 3 characters",
//         path: ["username"]
//     },
//     {
//         code: "invalid_type",
//         expected: "number",
//         received: "string",
//         message: "Expected number, received string",
//         path: ["age"]
//     }
// ]

/*
{
    username: "Username must be at least 3 characters",
    age: "Expected number, received string"
}
*/

// const obj = Object.fromEntries(errors.map((val) => {
//     return [val.path[0], val.message]
// }));
// console.log(obj);
// const obj = errors.reduce((acc, cur) => {
//     acc[cur.path[0]] = cur.message;
//     return acc;
// }, {});
// console.log(obj);

// const obj1 = {
//     x: 1,
//     y: 2
// }
// const obj2 = {
//     z: 3,
//     y: 4
// }
// const obj3 = {
//     id: 10,
//     name: 'An'
// }

// const result = Object.assign({}, obj1, obj2, obj3);
// console.log(obj1);
// console.log(result);
// console.log(result === obj1);

//Mục tiêu: Muốn gộp obj1, obj2, obj3 nhưng không muốn obj1 thay đổi

//Kế thừa -> Object prototype
//Constructor quản lý Literal -> Object

// Object.prototype.message = 'Học js không khó';

// const obj1 = {
//     name: 'An',
//     age: 34,
// }
// const obj2 = {
//     name: 'Tuấn',
//     email: 'an@gmail.com',
// }

// console.log(obj1.message);
// console.log(obj2);
// console.dir(String);
// let fullname = 'Hoàng An'; //String -> Object
// console.log(fullname.message);

// let age = 34; //Number -> Object
// console.log(age.message);

// let check = false; //Boolean -> Object
// console.log(check.message);

// let price = 123n; //BigInt -> Object
// console.log(price.message);

// const users = [1, 2, 3]; //Array -> Object
// console.log(users.message);

// Array.prototype.sayHi = () => {
//     return 'Học js';
// }
// const users = ['A', 'B', 'C'];
// console.log(users.sayHi());

// const btn = document.querySelector('button');
// console.dir(btn);
