document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("poemInput");
    const btn = document.getElementById("analyzeBtn");
    const out = document.getElementById("result");

    const vowels = "аеёиоуыэюя";

    function countSyllables(line) {
        let count = 0;
        for (let ch of line.toLowerCase()) {
            if (vowels.includes(ch)) {
                count++;
            }
        }
        return count;
    }

    btn.onclick = () => {
        const lines = input.value.split("\n");
        
        if (!input.value.trim()) {
            out.innerHTML = '<p style="color: #A67C52;">❌ Будь ласка, введіть текст вірша.</p>';
            return;
        }
        
        let html = '<div class="analysis-results">';
        let totalSyllables = 0;
        let lineCount = 0;

        for (let line of lines) {
            if (!line.trim()) continue;
            
            const syllables = countSyllables(line);
            totalSyllables += syllables;
            lineCount++;
            
            html += `
                <div class="line-block">
                    <div class="line-text">📜 ${line}</div>
                    <div class="syllable-count">складів: <strong>${syllables}</strong></div>
                </div>
            `;
        }
        
        const avgSyllables = lineCount > 0 ? (totalSyllables / lineCount).toFixed(1) : 0;
        
        html += `
            </div>
            <div class="analysis-summary">
                <div class="summary-title">📊 Загальна статистика</div>
                <div>Рядків: <strong>${lineCount}</strong></div>
                <div>Складів у вірші: <strong>${totalSyllables}</strong></div>
                <div>Середня довжина рядка: <strong>${avgSyllables}</strong> складів</div>
            </div>
            <div class="legend">
                <div class="legend-title">ℹ️ Про аналізатор</div>
                <div>Ця версія підраховує кількість складів (голосних літер) у кожному рядку.</div>
                <div>Для точного визначення наголосів та розміру вірша потрібен словник, який буде додано в наступних версіях.</div>
            </div>
        `;
        
        out.innerHTML = html;
    };
});