// ============ 仁归文化内容库 ============
// 包含古诗词、星宿文化、祝福语等，供AI和游戏模块调用
(function (global) {
    const RenguiCulture = {
        // 雨主题古诗词（用于雨点心）
        rainPoems: {
            sadness: [
                { quote: '梧桐更兼细雨，到黄昏、点点滴滴。', author: '李清照·声声慢',
                  interpretation: '千年前的李清照也曾在这样的雨夜感到愁绪。你的感受并不孤单，雨水会带走一些沉重。' },
                { quote: '悲欢离合总无情，一任阶前、点滴到天明。', author: '蒋捷·虞美人',
                  interpretation: '蒋捷听雨时悟透了人生。此刻的难过，终会成为你故事里的一页。' },
                { quote: '自在飞花轻似梦，无边丝雨细如愁。', author: '秦观·浣溪沙',
                  interpretation: '愁绪如雨丝般轻柔，让它们慢慢飘落，不必急着赶走。' }
            ],
            anxiety: [
                { quote: '莫听穿林打叶声，何妨吟啸且徐行。', author: '苏轼·定风波',
                  interpretation: '苏轼告诉我们，风雨来了，就慢慢走。你的焦虑像这场雨，总会停的。' },
                { quote: '春潮带雨晚来急，野渡无人舟自横。', author: '韦应物·滁州西涧',
                  interpretation: '有时候，我们不需要急着靠岸。在雨中静静停泊也很好。' },
                { quote: '一蓑烟雨任平生。', author: '苏轼·定风波',
                  interpretation: '把风雨当作人生的常态，就能走得更加从容。' }
            ],
            loneliness: [
                { quote: '雨打梨花深闭门，忘了青春，误了青春。', author: '唐寅·一剪梅',
                  interpretation: '孤独的时候，可以试着和自己说说话。我在这里陪着你。' },
                { quote: '寒雨连江夜入吴，平明送客楚山孤。', author: '王昌龄·芙蓉楼送辛渐',
                  interpretation: '离别的雨夜总是格外清冷。但请相信，天总会亮的。' }
            ],
            default: [
                { quote: '好雨知时节，当春乃发生。', author: '杜甫·春夜喜雨',
                  interpretation: '像春雨一样温柔地对待自己吧。' },
                { quote: '空山新雨后，天气晚来秋。', author: '王维·山居秋暝',
                  interpretation: '雨后的空气最是清新。让心事也如这秋雨，洗去尘埃。' }
            ]
        },

        // 星主题古诗词（用于欣雨点）
        starPoems: [
            { quote: '星垂平野阔，月涌大江流。', author: '杜甫·旅夜书怀',
              blessing: '愿你如星垂平野，拥有广阔的天地。' },
            { quote: '七八个星天外，两三点雨山前。', author: '辛弃疾·西江月',
              blessing: '愿你的生活如这星雨，清新而美好。' },
            { quote: '云母屏风烛影深，长河渐落晓星沉。', author: '李商隐·嫦娥',
              blessing: '即使长夜漫漫，晓星终会升起。' },
            { quote: '纤云弄巧，飞星传恨，银汉迢迢暗度。', author: '秦观·鹊桥仙',
              blessing: '愿你的心意，都能被温柔传递。' }
        ],

        // 二十八星宿简表
        constellations: [
            { name: '角宿', element: '木', meaning: '东方苍龙之角，象征开端与勇气', blessing: '愿你如角宿般，勇敢开启新的篇章。' },
            { name: '亢宿', element: '金', meaning: '苍龙之颈，象征支撑与坚韧', blessing: '愿你如亢宿般，坚韧不拔。' },
            { name: '氐宿', element: '土', meaning: '苍龙之胸，象征根基与稳定', blessing: '愿你如氐宿般，脚踏实地。' },
            { name: '房宿', element: '日', meaning: '苍龙之腹，象征包容与丰盈', blessing: '愿你如房宿般，内心丰盈。' },
            { name: '心宿', element: '月', meaning: '苍龙之心，代表爱与情感', blessing: '愿你的心永远被爱充盈，如心宿般温暖。' },
            { name: '尾宿', element: '火', meaning: '苍龙之尾，象征灵活与转变', blessing: '愿你如尾宿般，灵活应对变化。' },
            { name: '箕宿', element: '水', meaning: '苍龙之箕，象征播撒与收获', blessing: '愿你如箕宿般，播种希望，收获美好。' }
        ],

        // 释忧气球文案
        balloonReleaseMessages: [
            '气球飘走了，你的烦恼也随之远去。',
            '看着它飞向天空，你的心是否轻了一点？',
            '做得好。放下，是一种勇敢。',
            '天空那么大，容得下你的所有烦恼。',
            '愿风带走它，也带走你心头的那片乌云。'
        ],

        // 静心呼吸祝福
        breathBlessings: [
            '每一次呼吸，都是一次新生。',
            '你的节奏，就是最好的节奏。',
            '慢慢来，不急。',
            '此刻，你只需要呼吸。',
            '一呼一吸，一念一清净。'
        ],

        // 雨巷寻伞的隐藏诗句
        umbrellaPoem: {
            fragments: [
                { id: 1, text: '竹杖芒鞋轻胜马', hint: '藏在左侧青石板下' },
                { id: 2, text: '谁怕？', hint: '躲在右侧油纸伞后' },
                { id: 3, text: '一蓑烟雨任平生', hint: '在雨巷深处的那盏灯旁' }
            ],
            fullPoem: '竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。',
            author: '苏轼·定风波'
        },

        // 摘星成诗 - 解锁诗句
        starCatchPoem: {
            fragments: [
                { id: 1, char: '星' },
                { id: 2, char: '垂' },
                { id: 3, char: '平' },
                { id: 4, char: '野' },
                { id: 5, char: '阔' }
            ],
            fullPoem: '星垂平野阔，月涌大江流。',
            author: '杜甫·旅夜书怀'
        },

        // 每日箴言
        dailyQuotes: [
            '不积跬步，无以至千里。 —《荀子》',
            '上善若水，水善利万物而不争。 —《道德经》',
            '知人者智，自知者明。 —《道德经》',
            '天行健，君子以自强不息。 —《易经》',
            '万物并作，吾以观复。 —《道德经》',
            '知止而后有定，定而后能静。 —《大学》',
            '此心安处是吾乡。 —苏轼',
            '行到水穷处，坐看云起时。 —王维'
        ]
    };

    global.RenguiCulture = RenguiCulture;
})(window);




