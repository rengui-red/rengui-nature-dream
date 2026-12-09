// ============ 仁归心理测评量表（SAS焦虑自评量表） ============
// 路径: src/js/core/mental-scale.js
// 依赖: 无（纯数据定义与计算）
(function (global) {
    const RenguiMentalScale = {
        // SAS量表题目定义（20题）
        SAS_QUESTIONS: [
            { id: 1, text: '我觉得比平常容易紧张和着急。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 2, text: '我无缘无故地感到害怕。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 3, text: '我容易心里烦乱或觉得惊恐。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 4, text: '我觉得我可能将要发疯。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 5, text: '我觉得一切都很好，也不会发生什么不幸。', options: [
                { label: '绝大部分或全部时间', score: 4 },
                { label: '相当多时间', score: 3 },
                { label: '小部分时间', score: 2 },
                { label: '没有或很少时间', score: 1 }
            ]},
            { id: 6, text: '我手脚发抖打颤。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 7, text: '我因为头痛、颈痛和背痛而苦恼。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 8, text: '我感觉容易衰弱和疲乏。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 9, text: '我觉得心平气和，并且容易安静坐着。', options: [
                { label: '绝大部分或全部时间', score: 4 },
                { label: '相当多时间', score: 3 },
                { label: '小部分时间', score: 2 },
                { label: '没有或很少时间', score: 1 }
            ]},
            { id: 10, text: '我觉得心跳得很快。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 11, text: '我因为一阵阵头晕而苦恼。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 12, text: '我有晕倒发作，或觉得要晕倒似的。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 13, text: '我呼气吸气都感到很容易。', options: [
                { label: '绝大部分或全部时间', score: 4 },
                { label: '相当多时间', score: 3 },
                { label: '小部分时间', score: 2 },
                { label: '没有或很少时间', score: 1 }
            ]},
            { id: 14, text: '我手脚麻木和刺痛。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 15, text: '我因为胃痛和消化不良而苦恼。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 16, text: '我常常要小便。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 17, text: '我的手常常是干燥温暖的。', options: [
                { label: '绝大部分或全部时间', score: 4 },
                { label: '相当多时间', score: 3 },
                { label: '小部分时间', score: 2 },
                { label: '没有或很少时间', score: 1 }
            ]},
            { id: 18, text: '我脸红发热。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]},
            { id: 19, text: '我容易入睡并且一夜睡得很好。', options: [
                { label: '绝大部分或全部时间', score: 4 },
                { label: '相当多时间', score: 3 },
                { label: '小部分时间', score: 2 },
                { label: '没有或很少时间', score: 1 }
            ]},
            { id: 20, text: '我做恶梦。', options: [
                { label: '没有或很少时间', score: 1 },
                { label: '小部分时间', score: 2 },
                { label: '相当多时间', score: 3 },
                { label: '绝大部分或全部时间', score: 4 }
            ]}
        ],

        // 计算SAS总分和标准分
        calculateSAS(answers) {
            // answers: { 1: score, 2: score, ... } 20个
            let rawTotal = 0;
            for (let i = 1; i <= 20; i++) {
                rawTotal += (answers[i] || 1); // 默认1分
            }
            const standardScore = Math.round(rawTotal * 1.25);
            return { rawTotal, standardScore };
        },

        // 获取结果等级与建议
        getResultLevel(standardScore) {
            if (standardScore < 50) {
                return {
                    level: '正常',
                    className: 'rg-level-normal',
                    desc: '您的焦虑水平在正常范围内。保持当前的生活节奏，继续关注自己的心理健康。'
                };
            } else if (standardScore < 60) {
                return {
                    level: '轻度焦虑',
                    className: 'rg-level-mild',
                    desc: '您可能存在轻度焦虑。建议适当增加休息时间，尝试深呼吸、冥想或运动来放松身心。如果持续感到不适，请考虑寻求专业帮助。'
                };
            } else if (standardScore < 70) {
                return {
                    level: '中度焦虑',
                    className: 'rg-level-moderate',
                    desc: '您可能存在中度焦虑。建议主动与信任的人交流感受，合理安排工作和休息。强烈建议咨询专业心理医生获得更详细的评估和指导。'
                };
            } else {
                return {
                    level: '重度焦虑',
                    className: 'rg-level-severe',
                    desc: '您可能存在较严重的焦虑状态。请务必重视，建议尽快联系专业心理医生或拨打心理援助热线。您不是一个人在战斗，寻求帮助是勇敢的表现。'
                };
            }
        }
    };

    global.RenguiMentalScale = RenguiMentalScale;
})(window);


