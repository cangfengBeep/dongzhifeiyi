/* 发布和删除评论  */

// 发布按钮与评论列表容器
const publishBtn = document.querySelector('#publish-btn');
const commentsContainer = document.querySelector('#comments-container');

// 创建一条评论并插入列表：
function addCommentToPage(text) {
    const item = document.createElement('div');
    item.className = 'item';

    const info = document.createElement('div');
    info.className = 'info';

    const nameEl = document.createElement('p');
    nameEl.className = 'name';
    nameEl.innerText = '用户';

    const textEl = document.createElement('p');
    textEl.className = 'text';
    textEl.innerText = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerText = '删除';
    // 点击删除按钮，移除整条评论
    deleteBtn.addEventListener('click', function () {
        commentsContainer.removeChild(item);
    });

    info.appendChild(nameEl);
    info.appendChild(textEl);
    item.appendChild(info);
    item.appendChild(deleteBtn);
    commentsContainer.appendChild(item);
}

// 发布评论：内容为空时提示，否则插入列表并清空输入框
function publishComment() {
    const tx = document.querySelector('#tx');
    const commentText = tx.value.trim();
    if (!commentText) {
        alert('评论区内容不能为空!');
        tx.focus();
        return;
    }
    addCommentToPage(commentText);
    tx.value = '';
    tx.focus();
}

// 点击发布按钮发布评论
publishBtn.addEventListener('click', publishComment);
