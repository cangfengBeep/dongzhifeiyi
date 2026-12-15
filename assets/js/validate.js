/* 注册表单校验  */
let code = "";   // 当前验证码
// 需要校验的字段 id
const ids = ['username', 'password', 'repassword', 'qq', 'email', 'captcha'];
// 在提示框中显示校验信息，并给输入框添加或去掉 warn 样式
function showMsg(id, msg) {
    const box = document.getElementById('err_' + id);
    const input = document.getElementById(id);
    box.innerHTML = msg;
    if (msg === '') {
        input.className = '';
    } else {
        input.className = 'warn';
    }
}

// 随机生成 4 位验证码并显示，同时清空验证码输入框
function makeCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXY3456789';
    code = '';
    for (let i = 0; i < 4; i++) {
        code = code + chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('captchaCode').innerHTML = code;
    document.getElementById('captcha').value = '';
    showMsg('captcha', '');
}

// 按字段 id 分别校验，返回 true 表示通过
function check(id) {
    const v = document.getElementById(id).value.replace(/^\s+|\s+$/g, '');
    let msg = '';

    if (id === 'username') {
        if (v === '') {
            msg = '用户名不能为空';
        } else if (v.length < 4 || v.length > 16) {
            msg = '用户名长度必须为4-16位';
        } else if (/^[0-9]/.test(v)) {
            msg = '用户名不能以数字开头';
        } else if (!/^[A-Za-z0-9_]+$/.test(v)) {
            msg = '用户名只能包含字母、数字和下划线';
        }
    } else if (id === 'password') {
        // 密码：6-15位，同时包含字母和数字即可
        if (v === '') {
            msg = '密码不能为空';
        } else if (v.length < 6 || v.length > 15) {
            msg = '密码长度必须为6-15位';
        } else if (!/[A-Za-z]/.test(v)) {
            msg = '密码中必须包含字母';
        } else if (!/[0-9]/.test(v)) {
            msg = '密码中必须包含数字';
        }
    } else if (id === 'repassword') {
        if (v === '') {
            msg = '请再次输入密码';
        } else if (v !== document.getElementById('password').value) {
            msg = '两次输入的密码不一致';
        }
    } else if (id === 'qq') {
        // QQ号码：纯数字、至少9位、首位不能为0
        if (v === '') {
            msg = 'QQ号码不能为空';
        } else if (!/^[0-9]+$/.test(v)) {
            msg = 'QQ号码只能是数字';
        } else if (v.length < 9) {
            msg = 'QQ号码至少为9位';
        } else if (v.charAt(0) === '0') {
            msg = 'QQ号码首位不能为0';
        }
    } else if (id === 'email') {
        if (v === '') {
            msg = '电子邮箱不能为空';
        } else if (!/^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(v)) {
            msg = '电子邮箱格式不正确';
        }
    } else if (id === 'captcha') {
        if (v === '') {
            msg = '请输入验证码';
        } else if (v.toUpperCase() !== code) {
            msg = '验证码不正确';
        }
    }

    showMsg(id, msg);
    return msg === '';
}

// 输入框失去焦点时校验，获得焦点时清掉旧的错误提示
ids.forEach(function (id) {
    const input = document.getElementById(id);
    input.addEventListener('focus', function () {
        if (input.className === 'warn') {
            showMsg(id, '');
        }
    });
    input.addEventListener('blur', function () {
        check(id);
    });
});

// 修改密码时，如果确认密码已填写，同步重新校验确认密码
document.getElementById('password').addEventListener('input', function () {
    if (document.getElementById('repassword').value !== '') {
        check('repassword');
    }
});

// 点击验证码换一张
document.getElementById('captchaCode').onclick = makeCode;

// 提交表单：逐项校验，有错误就定位到第一个错误字段并阻止提交
document.getElementById('regForm').onsubmit = function () {
    let ok = true;
    let first = '';
    for (let i = 0; i < ids.length; i++) {
        if (!check(ids[i])) {
            ok = false;
            if (first === '') {
                first = ids[i];
            }
        }
    }
    if (!ok) {
        document.getElementById(first).focus();
        return false;
    }
    if (window.confirm('信息校验通过，是否打开注册结果页面？')) {
        showResult();
    }
    return false;
};

// 在新窗口中输出注册结果
function showResult() {
    let html = '<html><head><meta charset="utf-8"><title>注册结果</title></head>';
    html = html + '<body style="font-family:Microsoft YaHei;font-size:14px;padding:20px">';
    html = html + '<h3>注册成功</h3><hr>';
    html = html + '<p>用户名：' + document.getElementById('username').value + '</p>';
    html = html + '<p>QQ号码：' + document.getElementById('qq').value + '</p>';
    html = html + '<p>电子邮箱：' + document.getElementById('email').value + '</p>';
    html = html + '<p>注册时间：' + new Date().toLocaleString() + '</p>';
    html = html + '<p><input type="button" value="关闭" onclick="window.close()"></p>';
    html = html + '</body></html>';
    const win = window.open('', '_blank', 'width=420,height=320');
    if (win === null) {
        window.alert('浏览器拦截了弹出窗口，请允许弹出窗口后重试');
        return;
    }
    win.document.write(html);
    win.document.close();
}

// 确认后清空表单、提示信息和验证码
function resetForm() {
    if (!window.confirm('确定要清空已填写的内容吗？')) {
        return;
    }
    document.getElementById('regForm').reset();
    for (let i = 0; i < ids.length; i++) {
        showMsg(ids[i], '');
    }
    makeCode();
    document.getElementById('username').focus();
}

document.getElementById('resetBtn').addEventListener('click', resetForm);

// 页面打开时先生成一张验证码
makeCode();
