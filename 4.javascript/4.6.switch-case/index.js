const action = 'create';

switch (action) {
    case 'create':
    case 'add':
    case 'insert': {
        console.log('Thêm mới');
        break;
    }


    case 'update':
    case 'edit': {
        console.log('Cập nhật');
        break;
    }

    case 'delete':
    case 'remove': {
        console.log('Xóa');
        break;
    }

    case 'list':
    case 'find': {
        console.log('Xem danh sách');
        break;
    }

    default: {
        console.log('Không hợp lệ');
        break;
    }

}

if (action === 'create' || action === 'add' || action === 'insert') {
    console.log('Thêm mới');
} else if (action === 'update' || action === 'edit') {
    console.log('Cập nhật');
} else if (action === 'delete' || action === 'remove') {
    console.log('Xóa');
} else if (action === 'list' || action === 'find') {
    console.log('Xem danh sách');
} else {
    console.log('Không hợp lệ');
}