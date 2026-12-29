const progressBarEl = document.querySelector('.progress-bar');
const progressEl = progressBarEl.querySelector('.progress');
const dotEl = progressBarEl.querySelector('span');
let progressBarWidth = progressBarEl.clientWidth;

const handleDrag = (e) => {
    const offsetX = e.clientX - progressBarEl.offsetLeft;
    let percent = offsetX * 100 / progressBarWidth;
    if (percent < 0) {
        percent = 0;
    }
    if (percent > 100) {
        percent = 100;
    }
    progressEl.style.width = `${percent}%`;
}

progressBarEl.addEventListener('mousedown', handleDrag);

progressBarEl.addEventListener('mousedown', () => {
    document.addEventListener('mousemove', handleDrag);
});

document.addEventListener('mouseup', () => {
    document.removeEventListener('mousemove', handleDrag);
});

window.addEventListener('resize', () => {
    progressBarWidth = progressBarEl.clientWidth
})



//Bấm chuột xuống -> Giữ -> Kéo -> Nhả chuột

//Cách làm:
//Khi bấm chuột xuống -> lắng nghe event ở document
//Khi nhả chuột -> Xóa event