const progressBarEl = document.querySelector('.progress-bar');
const progressEl = progressBarEl.querySelector('.progress');
const dotEl = progressBarEl.querySelector('span');
const progressBarWidth = progressBarEl.clientWidth;
progressBarEl.addEventListener('mousedown', (e) => {
    const offsetX = e.clientX - progressBarEl.offsetLeft;
    const percent = offsetX * 100 / progressBarWidth;
    progressEl.style.width = `${percent}%`;
});

dotEl.addEventListener('mousedown', () => {
    document.addEventListener('mousemove', handleDrag);
});

document.addEventListener('mouseup', () => {
    document.removeEventListener('mousemove', handleDrag);
})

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

//Bấm chuột xuống -> Giữ -> Kéo -> Nhả chuột

//Cách làm:
//Khi bấm chuột xuống -> lắng nghe event ở document
//Khi nhả chuột -> Xóa event