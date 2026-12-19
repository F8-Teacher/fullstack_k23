// const isObject = (value) => {
//     return typeof value === 'object' && !Array.isArray(value) && value !== null;
// }

// const compareObject = (obj1, obj2) => {
//     if (Object.keys(obj1).length !== Object.keys(obj2).length) {
//         return false;
//     }
//     return Object.keys(obj1).every((key) => {
//         if (isObject(obj1[key]) && isObject(obj2[key])) {
//             return compareObject(obj1[key], obj2[key]);
//         }
//         return obj1[key] === obj2[key];
//     })
// }

// const obj1 = {
//     x: 1,
//     y: 2,
//     meta: {
//         z: 10
//     }
// }
// const obj2 = {
//     x: 1,
//     y: 2,
//     meta: {
//         z: 10
//     }
// }
// // console.log(compareObject(obj1, obj2));

// console.log(JSON.stringify(obj1) === JSON.stringify(obj2));

// const a = {
//     name: 'An',
//     email: 'an@gmail.com',
//     age: 34,
//     meta: {
//         value: 10
//     }
// }
// const b = { ...a };
// const b = Object.assign({}, a);
// const b = JSON.parse(JSON.stringify(a));
// a.name = 'Hoàng An';
// b.meta.value = 20;
// console.log(a);
// console.log(b);

//Destructuring
// const user = {
//     fullname: 'An',
//     email: 'an@gmail.com',
//     age: 34,
//     address: 'HN',
//     paymentMethod: undefined
// }
// const { fullname: _name, email, ...value } = user;
// console.log(_name);
// console.log(email);
// console.log(value);

// const { paymentMethod = 'COD' } = user;
// console.log(paymentMethod);

// const users = [
//     {
//         id: 1,
//         name: 'User 1'
//     },
//     {
//         id: 2,
//         name: 'User 2'
//     },
//     {
//         id: 3,
//         name: 'User 3'
//     }
// ];
// const getUser = (userId) => users.find(({ id }) => userId === id);
// console.log(getUser(1));

// const users = ["Hoàng An", 'hoangan.web@gmail.com', 34, 'Hà Nội'];
// const [fullname, email, , address] = users;
// console.log(fullname, email, address);

// const [fullname, ...values] = users;
// console.log(fullname);
// console.log(values);

// const a = 10;
// const b = 20;
// const key = 'name';

// const myObj = {
//     a,
//     b,
//     [key]: 'An'
// }

// console.log(myObj);

//Optional Chaining
// const user = null;
// console.log(user?.name);
// const user = {
//     sayHi() {
//         console.log('Ok chưa?');

//     }
// }
// user?.sayHi?.()

// const users = null;
// console.log(users?.[0]);

//Bất biến
// const user = Object.freeze({
//     x: 10,
//     y: 20
// })

// user.x = 30;

// console.log(user);

const state = Object.freeze({
    count: 10,
    message: "Hello anh em",
    products: ["Product 1", "Product 2", "Product 3"]
});

const newState = { ...state, products: [...state.products, 'Product 4'] };
console.log(newState);

//Bất đồng bộ
// - Event loop
// - Promise
// - Async/await