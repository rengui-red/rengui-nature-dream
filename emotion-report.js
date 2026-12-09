/**
 * 仁归 · 情绪周报生成器 (Emotion Weekly Report)
 */
(function() {
    // 仅在特定页面或者存在指定容器时运行
    document.addEventListener('DOMContentLoaded', function() {
        const reportContainer = document.getElementById('emotionReportContainer');
        if (!reportContainer) return;

        // 尝试从全局配置或本地存储获取数据
        const getStorage = (key) => {
            try { return JSON.parse(localStorage.getItem(key)) || []; } catch(e) { return []; }
        };

        // 假设你的存储键名（按实际项目调整前缀）
        const poems = getStorage('rengui_poem_collection') || getStorage('poem_collection');
        const wishes = getStorage('rengui_star_wishes') || getStorage('star_wishes');
        
        // 简单统计
        const poemCount = poems.length;
        const wishCount = wishes.length;

        // 判定情绪基调
        let title, emoji, message;
        if (poemCount > 3 && wishCount > 0) {
            title = "A Week of Expression and Hope";
            emoji = "🌱";
            message = "You've written many poems to release your feelings and planted new wishes. Your heart is working hard to heal and grow.";
        } else if (poemCount > 0) {
            title = "A Week of Gentle Reflection";
            emoji = "🍃";
            message = "You took time to put your thoughts into words. Every poem is a step towards understanding yourself better.";
        } else if (wishCount > 0) {
            title = "A Week of Looking Forward";
            emoji = "✨";
            message = "You planted wishes for the future. Even in tough times, you are holding onto a spark of light.";
        } else {
            title = "A Quiet Week";
            emoji = "☁️";
            message = "It's okay to have quiet days. Whenever you are ready, this space is here to listen.";
        }

        // 渲染 HTML
        reportContainer.innerHTML = `
            <div style="background: #fff; border-radius: 20px; padding: 24px; box-shadow: 0 6px 24px rgba(91, 170, 142, 0.12); border: 1px solid #D4E8DD; text-align: center; margin-top: 20px;">
                <div style="font-size: 2.5rem; margin-bottom: 12px;">${emoji}</div>
                <h3 style="color: #3D7A64; margin-bottom: 12px; font-size: 1.2rem;">${title}</h3>
                <p style="color: #6B7F73; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px;">${message}</p>
                <div style="display: flex; justify-content: center; gap: 20px; font-size: 0.9rem; color: #2D3E35; font-weight: 600;">
                    <div>📝 ${poemCount} Poems</div>
                    <div>⭐ ${wishCount} Wishes</div>
                </div>
            </div>
        `;
    });
})();




