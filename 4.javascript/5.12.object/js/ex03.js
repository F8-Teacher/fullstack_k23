// class App {
//     count = 0;
//     constructor() {
//         // this.handleClick = this.handleClick.bind(this);
//     }
//     handleClick() {
//         this.count++;
//         this.render();
//     }
//     render() {
//         const button = document.createElement('button');
//         button.innerText = 'Click me: '
//         const textNode = document.createTextNode(0);
//         textNode.data = this.count;
//         button.append(textNode);

//         button.addEventListener('click', () => this.handleClick());
//         document.querySelector('#app').innerText = '';
//         document.querySelector('#app').append(button);
//     }
// }

// new App().render();

const menus = [
    {
        id: 1,
        name: "Menu 1",
        parent: 0
    },
    {
        id: 2,
        name: "Menu 2",
        parent: 0
    },
    {
        id: 3,
        name: "Menu 3",
        parent: 0
    },
    {
        id: 4,
        name: "Menu 4",
        parent: 0
    },
    {
        id: 5,
        name: "Menu 2.1",
        parent: 2
    },
    {
        id: 6,
        name: "Menu 2.2",
        parent: 2
    },
    {
        id: 7,
        name: "Menu 2.3",
        parent: 2
    },
    {
        id: 8,
        name: "Menu 2.2.1",
        parent: 6
    },
    {
        id: 9,
        name: "Menu 2.2.2",
        parent: 6
    },
    {
        id: 10,
        name: "Menu 2.2.2.1",
        parent: 9
    },
    {
        id: 11,
        name: "Menu 2.2.2.2",
        parent: 9
    }
]
// console.log(menus);

menus.forEach(function (menu) {
    menu.children = menus.filter(function (m) {
        return m.parent === menu.id;
    });
});


const tree = menus.filter(function (menu) {
    return menu.parent === 0;
});

// console.log(tree);

const newArr = tree.flat(Infinity);
console.log(newArr);


// const nested = [
//     {
//         id: 1,
//         name: "Menu 1",
//         parent: 0
//     },
//     {
//         id: 2,
//         name: "Menu 2",
//         parent: 0,
//         children: [
//             {
//                 id: 5,
//                 name: "Menu 2.1",
//                 parent: 2
//             },
//             {
//                 id: 6,
//                 name: "Menu 2.2",
//                 parent: 2,
//                 children: [
//                     {
//                         id: 8,
//                         name: "Menu 2.2.1",
//                         parent: 6
//                     },
//                     {
//                         id: 9,
//                         name: "Menu 2.2.2",
//                         parent: 6
//                     }
//                 ]
//             },
//             {
//                 id: 7,
//                 name: "Menu 2.3",
//                 parent: 2
//             },
//         ]
//     },
//     {
//         id: 3,
//         name: "Menu 3",
//         parent: 0
//     },
//     {
//         id: 4,
//         name: "Menu 4",
//         parent: 0
//     },
// ];
// console.log(nested);
