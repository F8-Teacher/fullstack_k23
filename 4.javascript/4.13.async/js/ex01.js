//JS tồn tại cả đồng bộ, bất đồng bộ
// alert('Hello anh em');
// console.log('Ok chưa?');

// for (let i = 1; i <= 100_000; i++) {
//     console.log(i);
// }
// console.log('Xong');

// setTimeout(() => {
//     console.log('Học js không khó');
// }, 2_000);
// setInterval(() => {
//     console.log('Chạy');
// }, 2_000);
// console.log('Xong');

//Xử lý bất đồng bộ là làm gì?
// -> Xử lý để các tiến trình bất đồng bộ chạy lần lượt (Có sự chờ đợi)

//3 cách xử lý
// 1. Callback
// 2. Promise
// 3. Async/await

// const getUsers = (callback) => {
//     setTimeout(() => {
//         const users = ['User 1', 'User 2', 'User 3'];
//         callback(users);
//     }, 2000);
// }
// const getProducts = (callback) => {
//     setTimeout(() => {
//         const products = ['Product 1', 'Product 2', 'Product 3'];
//         callback(products);
//     }, 2000);
// }
// const showUsersMessage = () => {
//     console.log('Lấy users thành công');
// }
// const showProductsMessage = () => {
//     console.log('Lấy products thành công');
// }
// getUsers((data) => {
//     console.log(data);
//     showUsersMessage();
//     getProducts((data) => {
//         console.log(data);
//         showProductsMessage();
//     })
// });

//Promise: Khắc phục nhược điểm của callback (callback hell) thông qua kỹ thuật chaining (Chuỗi)
//Chaining: a().b().c().d()
//Khái niệm promise: 
// - Object đặc biệt giúp lưu trữ giá trị có ở trong tương lai
// - Lúc nào cần lấy giá trị đó ra -> Gọi method then(callback)

//2 bước: 
//B1: Tạo object promise
//B2: Lấy kết quả thông qua then

//Trạng thái:
// - pending: Đang chờ kết quả trong tương lai (Mặc định)
// - fulfilled: Tác vụ đã trả về kết quả -> thành công
// - rejected: Tác vụ đã trả về kết quả -> thất bại

//Quy tắc về trạng thái: Khi pending được chuyển sang fulfilled, rejected thì sẽ không chuyển sang trạng thái khác

// const getUsers = () => {
//     return new Promise((resolve, reject) => {
//         //resolve -> Hàm -> Dùng khi muốn đánh là fulfilled -> Thành công
//         //reject -> Hàm -> Dùng khi muốn đánh là rejected -> Thất bại
//         setTimeout(() => {
//             const status = false;
//             const users = ['User 1', 'User 2', 'User 3'];
//             if (status) {
//                 resolve(users);
//             } else {
//                 reject("Đã có lỗi khi lấy dữ liệu");
//             }

//         }, 2000);
//     })
// }

// getUsers().then((data) => {
//     console.log(data);
// }).catch(error => {
//     console.log(error);
// }).finally(() => {
//     console.log('Hoàn thành');
// })

//Cơ chế unwrap (Mở hộp)
// const myPromise = new Promise((resolve) => {
//     resolve({
//         content: new Promise(resolve => resolve("Hello anh em"))
//     });
// })
// myPromise.then(data => {
//     data.content.then(result => {
//         console.log(result);
//     })
// })

// const myPromise = new Promise((resolve) => {
//     resolve(new Promise(resolve => {
//         resolve(new Promise(resolve => {
//             resolve("Hello anh em");
//         }))
//     }))
// });
// myPromise.then(data => {
//     console.log(data);
// })

//Promise chaining
// const getA = () => {
//     return new Promise((resolve) => {
//         resolve("Get A");
//     })
// };

// const getB = () => {
//     return new Promise((resolve) => {
//         resolve("Get B");
//     })
// };

// const getC = () => {
//     return new Promise((resolve) => {
//         resolve("Get C");
//     })
// };

// getA()
//     .then(data => {
//         console.log(data);
//         return getB();
//     }).then(data => {
//         console.log(data);
//         return getC();
//     }).then(data => {
//         console.log(data);
//     })

// getA().then(data => {
//     console.log(data);
//     getB().then(data => {
//         console.log(data);
//         getC().then(data => {
//             console.log(data);
//         })
//     })
// })


// const myPromise = Promise.resolve(1);
// setTimeout(() => {
//     console.log(2);
// }, 0);
// myPromise.then(data => {
//     console.log(data);
// });
// console.log(3);

//3, 1, 2

// const getUsers = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject(new Error("Có lỗi xảy ra"));
//         }, 2000);
//     })
// };
// getUsers().then(data => {
//     console.log(data);
// }).catch((error) => {
//     console.log(error.stack);
// })

// const getUser = (userId) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const users = [
//                 {
//                     id: 1,
//                     name: "User 1",
//                     salary: 1000
//                 },
//                 {
//                     id: 2,
//                     name: "User 2",
//                     salary: 2000
//                 },
//                 {
//                     id: 3,
//                     name: "User 3",
//                     salary: 3000
//                 }
//             ];
//             resolve(users.find(user => user.id === userId));
//         }, Math.random() * 2_000);
//     })
// }
// const ids = [1, 2, 3];

//Yêu cầu: Tính tổng salary của các users có trong mảng ids
//Không được dùng Promise.all, async/await

// const getSalary = (ids) => {
//     return new Promise((resolve) => {
//         let total = 0;
//         let count = 0;
//         for (const id of ids) {
//             getUser(id).then(data => {
//                 total += data.salary;
//                 count++;
//                 if (count === ids.length) {
//                     resolve(total);
//                 }
//             })
//         }
//     })
// }
// getSalary(ids).then(total => {
//     console.log(total);
// })

//Promise.all(promiseArray): Giải quyết tất cả promise -> gom kết quả và trả về 1 lần
//Vấn đề: Chỉ cần 1 promise failed -> Dừng
// const getPromise1 = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('A');
//         }, 1000);
//     })
// };
// const getPromise2 = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('B');
//         }, 1500);
//     })
// };
// const getPromise3 = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('C');
//         }, 2000);
//     })
// };
// const start = Date.now();
// Promise.all([getPromise1(), getPromise2(), getPromise3()]).then(data => {
//     console.log(data);
//     const end = Date.now();
//     console.log(`${(end - start) / 1000}s`);

// })

// const start = Date.now();
// getPromise1().then(data => {
//     console.log(data);
//     return getPromise2();
// }).then(data => {
//     console.log(data);
//     return getPromise3();
// }).then(data => {
//     console.log(data);
//     const end = Date.now();
//     console.log(`${(end - start) / 1000}s`);
// })

// const getUser = (userId) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const users = [
//                 {
//                     id: 1,
//                     name: "User 1",
//                     salary: 1000
//                 },
//                 {
//                     id: 2,
//                     name: "User 2",
//                     salary: 2000
//                 },
//                 {
//                     id: 3,
//                     name: "User 3",
//                     salary: 3000
//                 }
//             ];
//             resolve(users.find(user => user.id === userId));
//         }, Math.random() * 2_000);
//     })
// }
// const ids = [1, 2, 3];
// const getSalary = (ids) => {
//     return Promise.all(ids.map(id => getUser(id))).then(data => {
//         const total = data.reduce((acc, cur) => acc + cur.salary, 0);
//         return total;
//     })
// }
// getSalary(ids).then(data => {
//     console.log(data);
// });

// const getPromise1 = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('A');
//         }, 3000);
//     })
// };
// const getPromise2 = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve('B');
//             // reject('B failed');
//         }, 1500);
//     })
// };
// const getPromise3 = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('C');
//         }, 2000);
//     })
// };
// // Promise.allSettled([getPromise1(), getPromise2(), getPromise3()]).then(data => {
// //     // console.log(data);
// //     const result = data.filter((item) => item.status === 'fulfilled').map(val => val.value);
// //     console.log(result);
// // })

// Promise.race([getPromise1(), getPromise2(), getPromise3()]).then(data => {
//     console.log(data);
// })