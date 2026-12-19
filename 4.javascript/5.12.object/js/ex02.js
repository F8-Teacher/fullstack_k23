
// const user = {
//     id: 10,
//     fullname: 'Hoàng An',
//     getFullname() {
//         console.log(this);
//     },
//     getInfo() {
//         // const _this = this;
//         return {
//             age: 34,
//             getId: () => {
//                 console.log(this.id);
//             }
//         }
//     }
// }
// user.getInfo().getId();

// const user = {
//     x: 10
// }
// const customer = {
//     y: 20,
//     getX(a, b) {
//         console.log(this.x);
//         console.log(a, b);
//     }
// }

// const getXFunc = customer.getX.bind(user);
// getXFunc();

// customer.getX.bind(user)();

// customer.getX.call(user, 'F8', 'F88');

// const values = ['A', 'B'];
// customer.getX.apply(user, values);
// customer.getX.call(user, ...values);

//PascalCase
// function User(name, email) {
//     this.name = name;
//     this.email = email;
//     this.getName = function () {
//         return this.name
//     }
//     this.getEmail = function () {
//         return this.email;
//     }
// }

// //Bổ sung thêm phương thức, thuộc tính ở bên ngoài
// User.prototype.message = 'Học js không khó';
// User.prototype.getMessage = function () {
//     return this.message;
// }

// //Static: Truy cập trực tiếp qua constructor
// User.sayHi = function () {
//     console.log('Chào anh em K23');
// }

// const user1 = new User('User 1', 'user1@gmail.com');
// user1.age = 34;
// console.log(user1.message);

// const user2 = new User('User 2', 'user2@gmail.com');
// console.log(user2.message);

// //Truy cập static qua tên constructor
// User.sayHi()


//instance

//Ví dụ: Array.isArray(), Object.keys()
// const users = [1, 2, 3]; //instance của Array
// console.log(users.length);

//Class
// class User {
//     static message = 'Học js không khó';
//     constructor(nameVal, emailVal) {
//         this.name = nameVal;
//         this.email = emailVal;
//     }
//     static sayHi() {
//         console.log('Chào anh em');
//     }
//     getName() {
//         return this.name;
//     }
//     getEmail() {
//         return this.email;
//     }
// }
// const user1 = new User('User 1', 'user1@gmail.com');
// console.log(user1);
// console.log(User.message);
// User.sayHi();


// const user2 = new User('User 2', 'user2@gmail.com');
// console.log(user2);

// class User {
//     #data = ['Item 1', 'Item 2', 'Item 3'];

//     get latest() {
//         return this.#data.at(-1);
//     }

//     // set latest(value) {
//     //     if (!value) {
//     //         throw new Error("value không được để trống");
//     //     }
//     //     this.#data.push(value);
//     // }
// }

// const user = new User();
// user.latest = 'New value';
// console.log(user.latest);

//.length trong array
// const users = ['User 1', 'User 2', 'User 3', 'User 4'];
// console.log(users.length); //getter
// users.length = 2; //setter
// console.log(users);

// console.log(HTMLElement.prototype);

//Kế thừa: Tái sử dụng lại các phương thức, thuộc tính của class cha
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
}

class Auth extends User {
    message = 'Hello anh em';
    constructor(name, email, age) {
        super(name, email); //Gọi constructor của class cha
        this.age = age;
    }

    getProfile() {
        const name = this.getName();
        const email = this.getEmail();
        console.log(name);
        console.log(email);
    }

    getEmail() {
        console.log(super.getEmail());
        console.log('Email mới');
    }
}
const auth = new Auth('An', 'an@gmail.com', 34);
// auth.getProfile();
// console.log(auth.message);
// console.log(auth.age);

// auth.getEmail();

//sayHi(x)
//sayHi(x, y)

//user.sayHi(1,2)

//Ví dụ Java
/*
class A {
    max(int a, int b) {

    }

    max(double a, double b) {

    }
}

a = new A()
a.max(10, 15)
a.max(10.2, 10.2)
*/
