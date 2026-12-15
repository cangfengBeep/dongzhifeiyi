/* ---------- 1. 轮播图 ---------- */
const imgEl = document.getElementById('bannerImg');
const banner = document.getElementById('banner');
const images = [
    'assets/img/hero1.jpg',
    'assets/img/hero2.jpg',
    'assets/img/hero3.jpg',
    'assets/img/hero4.jpg'
];
let index = 0;
let timer = null;

// 切换到下一张图片
function nextImage() {
    index = (index + 1) % images.length;
    imgEl.src = images[index];
}

// 开启定时器，每 2 秒换一张；已经开启时不重复开启
function startCarousel() {
    if (timer !== null) return;
    timer = window.setInterval(nextImage, 2000);
}

// 停止轮播（鼠标移入时暂停）
function stopCarousel() {
    window.clearInterval(timer);
    timer = null;
}

// 页面加载后显示第一张图并开始轮播；鼠标移出后继续
if (imgEl && banner) {
    window.addEventListener('load', function () {
        imgEl.src = images[0];
        startCarousel();
    });

    banner.addEventListener('mouseenter', stopCarousel);
    banner.addEventListener('mouseleave', startCarousel);

    if (document.readyState === 'complete') startCarousel();
}

/* ---------- 2. 非遗名录标签 ---------- */
// 标签按钮与面板通过 data-target / data-panel 对应
const tabs = document.querySelectorAll('.tabs button[data-target]');
const panels = document.querySelectorAll('.panel[data-panel]');

for (let i = 0; i < tabs.length; i++) {
    const btn = tabs[i];
    btn.addEventListener('click', function () {
        // 当前按钮指向的面板名称
        const key = btn.getAttribute('data-target');

        // 更新按钮的 active 选中状态
        for (let j = 0; j < tabs.length; j++) {
            const b = tabs[j];
            const on = b === btn;
            b.classList.toggle('active', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
        }

        // 只显示与当前按钮对应的面板
        for (let k = 0; k < panels.length; k++) {
            const p = panels[k];
            p.classList.toggle('active', p.getAttribute('data-panel') === key);
        }
    });
}

/* ---------- 3. 谜语 ---------- */
const riddles = document.querySelectorAll('.riddle-item');

for (let i = 0; i < riddles.length; i++) {
    const item = riddles[i];
    const btn = item.querySelector('.btn-link');
    if (!btn) continue;

    btn.addEventListener('click', function () {
        // 切换 open 类控制谜底显示，并更新按钮文字
        const open = item.classList.toggle('open');
        btn.textContent = open ? '收起谜底' : '展开谜底';
    });
}

/* ---------- 4. 页脚年份 ---------- */
// 把页脚年份替换为当前年份
const year = document.getElementById('footYear');
if (year) year.textContent = new Date().getFullYear();
