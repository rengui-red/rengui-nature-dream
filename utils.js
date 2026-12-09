// ============ 仁归通用工具库 ============
(function (global) {
    const RenguiUtils = {
        // 安全转义HTML，防止XSS
        escapeHtml(text) {
            if (!text) return '';
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        },

        // 简易Toast提示
        showToast(message, duration = 2200) {
            // 移除已有toast
            document.querySelectorAll('.rg-toast').forEach(t => t.remove());
            const toast = document.createElement('div');
            toast.className = 'rg-toast';
            toast.textContent = message;
            toast.style.cssText = `
                position: fixed;
                bottom: 40px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(45, 62, 53, 0.92);
                color: #fff;
                padding: 14px 28px;
                border-radius: 30px;
                font-size: 14px;
                font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
                z-index: 99999;
                box-shadow: 0 4px 24px rgba(0,0,0,0.25);
                transition: opacity 0.4s ease;
                opacity: 0;
                animation: rgToastIn 0.3s forwards;
            `;
            // 注入动画
            if (!document.getElementById('rgToastStyle')) {
                const style = document.createElement('style');
                style.id = 'rgToastStyle';
                style.textContent = `
                    @keyframes rgToastIn { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
                    @keyframes rgToastOut { from { opacity: 1; } to { opacity: 0; transform: translate(-50%, 20px); } }
                `;
                document.head.appendChild(style);
            }
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.style.animation = 'rgToastOut 0.3s forwards';
                setTimeout(() => toast.remove(), 300);
            }, duration);
        },

        // 生成唯一ID
        generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
        },

        // 格式化日期时间
        formatDateTime(timestamp) {
            const d = new Date(timestamp);
            return `${d.getFullYear()}年${String(d.getMonth() + 1).padStart(2, '0')}月${String(d.getDate()).padStart(2, '0')}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        },
        
        // 格式化日期
        formatDate(timestamp) {
            const d = new Date(timestamp);
            return `${d.getFullYear()}年${String(d.getMonth() + 1).padStart(2, '0')}月${String(d.getDate()).padStart(2, '0')}日`;
        },
        
        // 获取今日日期字符串
        getTodayStr() {
            return this.formatDate(Date.now());
        },
        
        // 随机选取数组元素
        randomPick(arr) {
            return arr[Math.floor(Math.random() * arr.length)];
        },
        
        // 防抖
        debounce(fn, delay = 300) {
            let timer = null;
            return function(...args) {
                clearTimeout(timer);
                timer = setTimeout(() => fn.apply(this, args), delay);
            };
        }
    };

    global.RenguiUtils = RenguiUtils;
})(window);




