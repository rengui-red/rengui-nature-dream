// ============ 仁归音频引擎 ============
// 使用Web Audio API合成雨声等自然声音，无需外部音频文件
(function (global) {
    class AudioEngine {
        constructor() {
            this.ctx = null;
            this.activeNodes = [];
            this.isRunning = false;
        }

        // 初始化音频上下文
        init() {
            if (!this.ctx) {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        }

        // 创建雨声（白噪音+滤波）
        createRain(intensity = 0.5, duration = Infinity) {
            this.init();
            const bufferSize = 2 * this.ctx.sampleRate;
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);

            for (let i = 0; i < bufferSize; i++) {
                // 使用更真实的雨声噪声（混合高频与低频）
                data[i] = Math.random() * 2 - 1;
            }

            const source = this.ctx.createBufferSource();
            source.buffer = buffer;
            source.loop = true;

            // 低通滤波器
            const lowpass = this.ctx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.value = 800 + intensity * 1200;

            // 高通滤波器
            const highpass = this.ctx.createBiquadFilter();
            highpass.type = 'highpass';
            highpass.frequency.value = 100;

            // 增益
            const gain = this.ctx.createGain();
            gain.gain.value = 0.15 + intensity * 0.3;

            source.connect(highpass);
            highpass.connect(lowpass);
            lowpass.connect(gain);
            gain.connect(this.ctx.destination);

            source.start();
            this.activeNodes.push({ source, gain });
            this.isRunning = true;

            return { source, gain };
        }

        // 创建风铃声（随机音高）
        createWindChime(volume = 0.3) {
            this.init();
            const frequencies = [523, 659, 784, 1047, 1319, 1568];
            const f = RenguiUtils.randomPick(frequencies);
            const duration = 1.5;
            const startTime = this.ctx.currentTime;

            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = f;

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(startTime);
            osc.stop(startTime + duration);

            // 添加泛音
            const osc2 = this.ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = f * 2;
            const gain2 = this.ctx.createGain();
            gain2.gain.setValueAtTime(0, startTime);
            gain2.gain.linearRampToValueAtTime(volume * 0.3, startTime + 0.02);
            gain2.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.7);
            osc2.connect(gain2);
            gain2.connect(this.ctx.destination);
            osc2.start(startTime);
            osc2.stop(startTime + duration * 0.7);
        }

        // 创建宇宙低鸣
        createCosmicHum(duration = Infinity, volume = 0.08) {
            this.init();
            const osc1 = this.ctx.createOscillator();
            osc1.type = 'sine';
            osc1.frequency.value = 55;

            const osc2 = this.ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = 55.5;

            const gain = this.ctx.createGain();
            gain.gain.value = volume;

            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.ctx.destination);

            osc1.start();
            osc2.start();
            this.activeNodes.push({ source: osc1, gain });
            this.activeNodes.push({ source: osc2, gain });
        }

        // 设置节点音量
        setVolume(node, volume) {
            if (node && node.gain) {
                node.gain.gain.value = volume;
            }
        }

        // 停止所有
        stopAll() {
            this.activeNodes.forEach(node => {
                try {
                    if (node.source && node.source.stop) node.source.stop();
                } catch (e) { /* 忽略已停止的 */ }
            });
            this.activeNodes = [];
            this.isRunning = false;
        }

        // 停止某个节点
        stopNode(node) {
            if (node && node.source && node.source.stop) {
                node.source.stop();
            }
            const index = this.activeNodes.indexOf(node);
            if (index > -1) this.activeNodes.splice(index, 1);
        }
    }

    global.RenguiAudio = new AudioEngine();
})(window);





