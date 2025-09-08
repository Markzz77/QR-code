// 等待頁面載入完成
document.addEventListener('DOMContentLoaded', function() {

    // 抽獎按鈕與結果
    const drawButton = document.getElementById('drawButton');
    const lotteryResult = document.getElementById('lotteryResult');
    const historyList = document.getElementById('historyList');
    const noteElement = document.querySelector('.lottery-note');
    const resetButton = document.getElementById('resetButton');

    // 六個獎項（可自行調整文字）
    const prizes = [
        '獎項一：銘謝惠顧~搞鬼咕嚕',
        '獎項二：咕嚕愛漂漂~',
        '獎項三：出遊飯店我包了~',
        '獎項四：購物車任10件挑選小魔法~',
        '獎項五：神秘集點卡"蘋果"',
        '獎項六：神秘集點卡"機機"'
    ];

    // ---- 狀態持久化：localStorage ----
    const STORAGE_KEY = 'lottery_state_v1';

    function getInitialState() {
        return {
            availablePrizes: prizes.slice(),
            history: [] // { prize: string, time: ISOString }
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return getInitialState();
            const parsed = JSON.parse(raw);

            const availablePrizes = Array.isArray(parsed?.availablePrizes)
                ? parsed.availablePrizes.filter(p => prizes.includes(p))
                : prizes.slice();

            const history = Array.isArray(parsed?.history)
                ? parsed.history.filter(e => e && typeof e.prize === 'string' && typeof e.time === 'string')
                : [];

            return { availablePrizes, history };
        } catch (err) {
            console.warn('載入抽獎狀態失敗，將使用預設值。', err);
            return getInitialState();
        }
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
            console.warn('儲存抽獎狀態失敗。', err);
        }
    }

    let state = loadState();

    // ---- 工具函式 ----
    function pickRandomFromArray(arr) {
        const randomIndex = Math.floor(Math.random() * arr.length);
        return arr[randomIndex];
    }

    function formatDateTime(isoString) {
        const d = new Date(isoString);
        if (isNaN(d.getTime())) return isoString;
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
    }

    function setButtonLoading(isLoading) {
        if (!drawButton) return;
        drawButton.disabled = isLoading;
        drawButton.textContent = isLoading ? '抽取中…' : '抽獎';
    }

    function renderHistory() {
        if (!historyList) return;
        historyList.innerHTML = '';
        if (!state.history.length) {
            const li = document.createElement('li');
            li.textContent = '尚未有抽獎紀錄';
            historyList.appendChild(li);
            return;
        }
        state.history.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `${formatDateTime(entry.time)} 抽中：${entry.prize}`;
            historyList.appendChild(li);
        });
    }

    function updateNoteAndButton() {
        if (noteElement) {
            noteElement.textContent = `共有 6 個選項，剩餘 ${state.availablePrizes.length} 個`;
        }
        if (drawButton) {
            if (state.availablePrizes.length === 0) {
                drawButton.disabled = true;
                drawButton.textContent = '已抽完';
            } else {
                drawButton.disabled = false;
                drawButton.textContent = '抽獎';
            }
        }
        if (resetButton) {
            // 僅在抽完後啟用重置
            resetButton.disabled = state.availablePrizes.length !== 0;
        }
    }

    if (drawButton && lotteryResult) {
        drawButton.addEventListener('click', function() {
            if (!state.availablePrizes.length) {
                lotteryResult.textContent = '所有獎項已抽完 🎉';
                updateNoteAndButton();
                return;
            }

            setButtonLoading(true);

            // 簡單的抽獎動畫/延遲效果（從剩餘獎項中跑馬燈）
            let ticks = 12; // 跑馬燈次數
            let tick = 0;
            const interval = setInterval(() => {
                const tempPrize = pickRandomFromArray(state.availablePrizes);
                lotteryResult.textContent = '候選：' + tempPrize;
                tick++;
                if (tick >= ticks) {
                    clearInterval(interval);

                    const finalPrize = pickRandomFromArray(state.availablePrizes);
                    const removeIndex = state.availablePrizes.indexOf(finalPrize);
                    if (removeIndex > -1) {
                        state.availablePrizes.splice(removeIndex, 1);
                    }

                    const entry = { prize: finalPrize, time: new Date().toISOString() };
                    state.history.push(entry);
                    saveState(state);

                    lotteryResult.textContent = '恭喜抽中：' + finalPrize + ' 🎉';
                    renderHistory();
                    updateNoteAndButton();
                    setButtonLoading(false);
                }
            }, 100);
        });
    }

    // 初始渲染
    renderHistory();
    updateNoteAndButton();

    // 打字機效果：對愛心訊息逐字輸出
    (function initTypewriter() {
        const messageEl = document.querySelector('.message-text');
        if (!messageEl) return;
        const fullText = (messageEl.textContent || '').trim();
        if (!fullText) return;
        messageEl.textContent = '';
        messageEl.classList.add('typewriter');
        let index = 0;
        const baseDelayMs = 80;
        function typeNextChar() {
            if (index < fullText.length) {
                messageEl.textContent += fullText.charAt(index);
                index++;
                const ch = fullText.charAt(index - 1);
                const delay = ch === ' ' ? baseDelayMs / 2 : baseDelayMs;
                setTimeout(typeNextChar, delay);
            } else {
                // 結束後移除游標效果
                messageEl.classList.remove('typewriter');
            }
        }
        setTimeout(typeNextChar, 300);
    })();

    // 重置抽獎按鈕
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            const ok = window.confirm('確定要重置抽獎？\n這會清空所有抽獎紀錄並恢復所有獎項。');
            if (!ok) return;
            state = getInitialState();
            saveState(state);
            lotteryResult.textContent = '';
            renderHistory();
            updateNoteAndButton();
        });
    }

    // 頁面載入動畫
    setTimeout(() => {
        document.querySelector('.main-content').style.opacity = '1';
    }, 500);

    // 移除與彈窗相關的 Esc 事件，不再需要





    // 添加載入完成提示
    console.log('🎲 抽獎頁面載入完成，按下「抽獎」開始！');
});
