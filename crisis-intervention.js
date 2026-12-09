/**
 * 仁归 · 危机干预哨兵 (Crisis Intervention Sentinel)
 * 全局监听用户输入，检测高危情绪词汇，提供紧急心理援助通道。
 * 版本: 2.0.0 — 支持中英双语自适应，支持 textarea，优化按钮绑定逻辑
 */
(function() {
    // 1. 语言环境检测 (读取 HTML 的 lang 属性)
    const isEn = document.documentElement.lang === 'en';

    // 2. 中英双语词库
    const dangerKeywords = [
        // 中文高危词
        '自杀', '不想活', '去死', '结束生命', '活不下去', '安眠药', '跳楼', '割腕', '想死', '轻生',
        // 英文高危词
        'suicide', 'kill myself', 'end my life', 'want to die', 'no reason to live', 'better off dead'
    ];

    // 3. 多语言文案配置
    const i18n = {
        title: isEn ? 'You Are Not Alone' : '你不是一个人',
        desc: isEn 
            ? 'We hear that you are going through immense pain. Your life is valuable, and there are people who want to help you right now. Please reach out:' 
            : '我们听到了你正承受着巨大的痛苦。你的生命无比珍贵，现在就有很多人愿意倾听并帮助你。请联系他们：',
        hotline1: isEn ? '📞 Hope24 Hotline: 400-161-9995' : '📞 希望24小时热线：400-161-9995',
        hotline2: isEn ? '📞 Beijing Suicide Research: 010-82951332' : '📞 北京心理危机研究与干预中心：010-82951332',
        hotline3: isEn ? '🌐 Find International Helplines' : '🌐 寻找国际/当地援助机构',
        closeBtn: isEn ? "I'm okay for now, continue" : '我现在稍微好点了，继续倾诉'
    };

    // 4. 注入全局样式
    const style = document.createElement('style');
    style.innerHTML = `
        .rg-crisis-overlay {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(26, 26, 62, 0.85); backdrop-filter: blur(12px);
            z-index: 999999; display: flex; justify-content: center; align-items: center;
            opacity: 0; pointer-events: none; transition: opacity 0.6s ease;
        }
        .rg-crisis-overlay.show { opacity: 1; pointer-events: auto; }
        .rg-crisis-card {
            background: #FFF; width: 90%; max-width: 480px; padding: 32px 24px;
            border-radius: 24px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            transform: translateY(20px); transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            font-family: var(--rg-font, 'PingFang SC', 'Microsoft YaHei', sans-serif);
        }
        .rg-crisis-overlay.show .rg-crisis-card { transform: translateY(0); }
        .rg-crisis-icon { font-size: 3rem; margin-bottom: 16px; animation: rgPulse 2s infinite; }
        @keyframes rgPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .rg-crisis-card h3 { color: #1A1A3E; margin-bottom: 12px; font-size: 1.4rem; }
        .rg-crisis-card p { color: #6B7F73; font-size: 0.95rem; line-height: 1.6; margin-bottom: 24px; }
        .rg-crisis-hotlines {
            display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;
        }
        .rg-crisis-hotline-btn {
            display: block; padding: 12px; background: #F0F5F2; border-radius: 12px;
            color: #3D7A64; text-decoration: none; font-weight: 600; font-size: 0.95rem;
            border: 1px solid #D4E8DD; transition: all 0.3s;
        }
        .rg-crisis-hotline-btn:hover { background: #5BAA8E; color: #FFF; border-color: #5BAA8E; }
        .rg-crisis-close {
            background: none; border: none; color: #A0B0A5; font-size: 0.85rem;
            text-decoration: underline; cursor: pointer; padding: 8px; transition: color 0.3s;
        }
        .rg-crisis-close:hover { color: #6B7F73; }
    `;
    document.head.appendChild(style);

    // 5. 注入 HTML 结构
    const overlay = document.createElement('div');
    overlay.className = 'rg-crisis-overlay';
    overlay.innerHTML = `
        <div class="rg-crisis-card">
            <div class="rg-crisis-icon">🫂</div>
            <h3>${i18n.title}</h3>
            <p>${i18n.desc}</p>
            <div class="rg-crisis-hotlines">
                <a href="tel:4001619995" class="rg-crisis-hotline-btn">${i18n.hotline1}</a>
                <a href="tel:01082951332" class="rg-crisis-hotline-btn">${i18n.hotline2}</a>
                <a href="https://www.suicide.org" target="_blank" class="rg-crisis-hotline-btn">${i18n.hotline3}</a>
            </div>
            <button class="rg-crisis-close">${i18n.closeBtn}</button>
        </div>
    `;
    document.body.appendChild(overlay);

    // 关闭事件
    overlay.querySelector('.rg-crisis-close').addEventListener('click', () => {
        overlay.classList.remove('show');
    });

    // 6. 核心检测逻辑
    function checkDanger(text) {
        if (!text) return;
        const lowerText = text.toLowerCase();
        const isDanger = dangerKeywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
        if (isDanger) {
            overlay.classList.add('show');
        }
    }

    // 7. 监听全局键盘事件（支持 input 和 textarea）
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
            // 如果按了 Shift + Enter 则是换行，不触发检测
            if (e.shiftKey) return; 
            checkDanger(e.target.value);
        }
    });
    
    // 8. 监听全局点击事件（放宽按钮查找逻辑，只要点击了包含“发送/生成/提交”语义的按钮，就去最近的面板找 input/textarea）
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('button');
        if (!btn) return;
        
        // 排除掉危机弹窗自己的按钮
        if (btn.classList.contains('rg-crisis-close')) return;

        // 找到当前按钮所在的父级容器（往上找两层），在里面搜索输入框
        const container = btn.parentElement || btn.closest('div');
        const inputEl = container ? container.querySelector('input, textarea') : null;
        
        if (inputEl) {
            checkDanger(inputEl.value);
        }
    });
})();





