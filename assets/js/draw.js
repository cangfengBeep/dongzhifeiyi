/* 节日抽奖  */
// 奖池名单
const personArr = ['桂花冬酿酒', '冬至羊肉汤', '手作九九消寒图', '黑芝麻汤圆',
                   '白菜猪肉水饺', '红糖姜茶', '手缝暖袜', '冬至福袋'];
let pool = [];   // 本轮还没有被抽走的奖项

// 从 pool 中随机取出一项并删除，保证同一轮不重复
function getOne() {
    const random = Math.floor(Math.random() * pool.length);
    return pool.splice(random, 1)[0];
}

// 重置奖池，依次抽出一、二、三等奖
function draw() {
    pool = personArr.slice();
    document.getElementById('one').innerText = getOne();
    document.getElementById('two').innerText = getOne();
    document.getElementById('three').innerText = getOne();
}

// 点击按钮重新抽奖，页面打开时先抽一轮
document.getElementById('drawBtn').addEventListener('click', draw);
draw();
