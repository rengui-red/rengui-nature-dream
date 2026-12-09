// ============ 仁归AI引擎（本地情感分析+诗意回应） ============
(function (global) {
    const RenguiAI = {
        // 情感关键词库
        emotionKeywords: {
            positive: ['开心', '高兴', '快乐', '幸福', '喜欢', '美好', '阳光', '温暖', '成功', '感谢', '爱', '平静', '放松', '希望', '期待'],
            negative: ['难过', '伤心', '焦虑', '压力', '累', '疲惫', '痛苦', '孤独', '害怕', '生气', '烦躁', '沮丧', '失落', '哭', '失眠', '压抑', '迷茫', '无助'],
            sadness: ['难过', '伤心', '哭', '流泪', '失恋', '失去', '悲伤', '心碎', '遗憾'],
            anxiety: ['焦虑', '紧张', '害怕', '恐惧', '压力', '不安', '失眠', '担忧', '恐慌'],
            loneliness: ['孤独', '寂寞', '一个人', '无人', '没人理解', '孤立'],
            greeting: ['你好', '嗨', '在吗', '早上好', '晚上好', 'hello', 'hi', 'hey'],
            thanks: ['谢谢', '感谢', '多谢', '感恩']
        },

        // 通用回应（针对不同情感）
        generalResponses: {
            positive: [
                '真为你感到开心！继续保持这样的好心情吧。',
                '听起来很棒！感谢你愿意和我分享这份喜悦。',
                '美好的事情值得被记住。你此刻的感受很重要。',
                '你的快乐也感染了我，一起享受这份美好吧。'
            ],
            negative: [
                '听起来你最近有些辛苦。我在这里陪着你，你可以慢慢说。',
                '我能感受到你的情绪有些低落。没关系，情绪就像云朵，总会飘走的。',
                '谢谢你愿意告诉我这些。你并不孤单，我会一直在这里倾听。',
                '这种感觉一定很不容易。试着深呼吸一下，我们慢慢聊。'
            ],
            neutral: [
                '我在听，你可以继续说下去。',
                '嗯嗯，我明白你的意思。还有别的想分享吗？',
                '谢谢你和我分享这些。你希望我提供建议，还是仅仅倾听呢？',
                '每个人的感受都值得被尊重。你可以放心地在这里表达。'
            ]
        },

        // 通用回应
        respond(input, mode = 'general') {
            const text = input.trim();
            if (!text) return '我在听，请继续说说吧。';

            // 问候
            if (this._containsAny(text, this.emotionKeywords.greeting)) {
                return '你好呀，我是仁归。很高兴见到你，今天想和我聊些什么呢？🌿';
            }
            // 感谢
            if (this._containsAny(text, this.emotionKeywords.thanks)) {
                return '不用客气，能帮到你是我的荣幸。记得好好照顾自己。💚';
            }

            // 情感分析
            const posCount = this._countMatches(text, this.emotionKeywords.positive);
            const negCount = this._countMatches(text, this.emotionKeywords.negative);

            let response;
            if (negCount > posCount) {
                response = RenguiUtils.randomPick(this.generalResponses.negative);
            } else if (posCount > negCount) {
                response = RenguiUtils.randomPick(this.generalResponses.positive);
            } else {
                response = RenguiUtils.randomPick(this.generalResponses.neutral);
            }

            // 根据不同模式附加
            if (mode === 'rain') {
                response += ' ' + RenguiUtils.randomPick([
                    '雨水会带走这些的。',
                    '听，雨声在陪着你。',
                    '让所有不愉快都随着雨滴落下吧。',
                    '雨后的空气，总是格外清新。'
                ]);
            } else if (mode === 'star') {
                response += ' ' + RenguiUtils.randomPick([
                    '你的心愿，已经在星空中发芽了。',
                    '每一颗星星都曾是一个愿望。',
                    '相信你的心愿会被看见的。',
                    '星光不负赶路人。'
                ]);
            }

            return response;
        },

        // 雨点心诗意回应
        respondRainPoetic(input) {
            const text = input.trim();
            if (!text) return '写下你的烦恼，让雨带走吧。';

            // 检测情感类型
            let emotion = 'default';
            if (this._containsAny(text, this.emotionKeywords.sadness)) emotion = 'sadness';
            else if (this._containsAny(text, this.emotionKeywords.anxiety)) emotion = 'anxiety';
            else if (this._containsAny(text, this.emotionKeywords.loneliness)) emotion = 'loneliness';

            const pool = RenguiCulture.rainPoems[emotion] || RenguiCulture.rainPoems.default;
            const chosen = RenguiUtils.randomPick(pool);

            return {
                quote: chosen.quote,
                author: chosen.author,
                interpretation: chosen.interpretation,
                fullText: `「${chosen.quote}」\n— ${chosen.author}\n\n${chosen.interpretation}\n\n雨还在下，我在这里。`
            };
        },

        // 欣雨点祝愿回应
        respondStarBlessing(wish, constellation = '') {
            const baseBlessing = RenguiUtils.randomPick([
                '愿你的心愿如同种子，在时光中静静发芽。',
                '星光不负赶路人，你许下的愿，宇宙会记得。',
                '当你在夜晚仰望星空，你的愿望也在望着你。',
                '每一个认真的愿望，都值得被温柔对待。'
            ]);

            let fullText = baseBlessing;

            if (constellation && constellation.blessing) {
                fullText += ' ' + constellation.blessing;
            }

            // 随机附一句古诗
            const poem = RenguiUtils.randomPick(RenguiCulture.starPoems);
            fullText += `\n\n「${poem.quote}」\n— ${poem.author}`;

            return fullText;
        },

        // 获取每日箴言
        getDailyQuote() {
            const today = new Date().toDateString();
            let index = 0;
            for (let i = 0; i < today.length; i++) {
                index += today.charCodeAt(i);
            }
            return RenguiCulture.dailyQuotes[index % RenguiCulture.dailyQuotes.length];
        },

        // 检测是否包含任一关键词
        _containsAny(text, keywords) {
            return keywords.some(kw => text.includes(kw));
        },

        // 统计关键词出现次数
        _countMatches(text, keywords) {
            let count = 0;
            keywords.forEach(kw => {
                const regex = new RegExp(kw, 'g');
                const matches = text.match(regex);
                if (matches) count += matches.length;
            });
            return count;
        }
    };

    global.RenguiAI = RenguiAI;
})(window);



