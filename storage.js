// ============ 仁归本地存储封装 ============
(function (global) {
    const RenguiStorage = {
        // 获取数据（自动JSON解析）
        get(key) {
            try {
                const value = localStorage.getItem(key);
                return value ? JSON.parse(value) : null;
            } catch (e) {
                console.error('[RenguiStorage] get error:', e);
                return null;
            }
        },

        // 保存数据（自动JSON序列化）
        set(key, data) {
            try {
                localStorage.setItem(key, JSON.stringify(data));
                return true;
            } catch (e) {
                console.error('[RenguiStorage] set error:', e);
                return false;
            }
        },

        // 删除数据
        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (e) {
                return false;
            }
        },

        // 清空所有仁归数据
        clearAll() {
            const prefix = RenguiConfig.STORAGE_PREFIX;
            const keys = Object.keys(localStorage).filter(k => k.startsWith(prefix));
            keys.forEach(k => localStorage.removeItem(k));
            return keys.length;
        },
        
        // 获取所有仁归数据键
        getAllKeys() {
            const prefix = RenguiConfig.STORAGE_PREFIX;
            return Object.keys(localStorage).filter(k => k.startsWith(prefix));
        },
        
        // 导出所有数据为JSON
        exportAll() {
            const data = {};
            this.getAllKeys().forEach(key => {
                data[key] = this.get(key);
            });
            return JSON.stringify(data, null, 2);
        },
        
        // 从JSON导入数据
        importAll(jsonStr) {
            try {
                const data = JSON.parse(jsonStr);
                Object.keys(data).forEach(key => {
                    this.set(key, data[key]);
                });
                return true;
            } catch (e) {
                console.error('[RenguiStorage] import error:', e);
                return false;
            }
        }
    };

    global.RenguiStorage = RenguiStorage;
})(window);




