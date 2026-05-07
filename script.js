document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const envelopePage = document.getElementById('envelope-page');
    const letterPage = document.getElementById('letter-page');

    envelope.addEventListener('click', () => {
        // 1. 先播放信封打開動畫
        envelope.classList.add('open');

        // 2. 延遲 0.6 秒後切換頁面
        setTimeout(() => {
            envelopePage.classList.add('hidden');
            letterPage.classList.remove('hidden');
        }, 600);
    });
});