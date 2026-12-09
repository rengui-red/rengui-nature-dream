// ============ 仁归全局配置 ============
(function (global) {
    const RenguiConfig = {
        VERSION: '2.0.0',
        APP_NAME: '仁归',
        APP_SUBTITLE: '自我解放，修心养性，让心灵找到归处',
        STORAGE_PREFIX: 'rengui_',
        IS_DEV: false,
        
        // 可选后端API地址（默认null，不使用后端）
        API_BASE_URL: null,
        
        // 存储键定义
        STORAGE_KEYS: {
            DIARY: 'diary_entries',
            SAS_HISTORY: 'sas_history',
            RAIN_HISTORY: 'rain_history',
            STAR_WISHES: 'star_wishes',
            RAIN_MIXER: 'rain_mixer_config',
            STAR_GARDEN: 'star_garden',
            UMBRELLA_FOUND: 'umbrella_found',
            STAR_COLLECTED: 'star_collected',
            METEOR_WISHES: 'meteor_wishes',
            BREATH_FLOWERS: 'breath_flowers',
            WORRY_BALLOONS: 'worry_balloons',
            RIFFLE_STONES: 'ripple_stones',
            FOG_DOODLES: 'fog_doodles',
            CONSTELLATION_SEEN: 'constellation_seen',
            AI_CHAT_HISTORY: 'ai_chat_history'
        },
        
        // 获取带前缀的键名
        getKey(shortKey) {
            return this.STORAGE_PREFIX + shortKey;
        }
    };

    global.RenguiConfig = RenguiConfig;
})(window);




