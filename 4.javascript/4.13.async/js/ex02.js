//async -> Loại hàm -> Luôn trả về 1 promise
//await -> Chờ callback của promise -> Đặt trong async function
//1 await = 1 then

// const getUsers = () => new Promise((resolve, reject) => {
//     setTimeout(() => {
//         // resolve('My users');
//         reject(new Error("My error"))
//     }, 2000);
// })

// const doSomething = async () => {
//     try {
//         const users = await getUsers();
//         console.log(users);
//         console.log('A');
//         console.log('B');
//         console.log('C');
//     } catch (error) {
//         console.log(error);
//     } finally {
//         console.log('Hoàn thàn');
//     }
// }
// doSomething();

// const users = await getUsers();
// console.log(users);
// console.log('A');
// console.log('B');
// console.log('C');