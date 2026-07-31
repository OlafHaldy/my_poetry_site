document.getElementById("analyzeBtn").addEventListener("click", () => {
    let text = document.getElementById("inputText").value.trim();
    let resultBox = document.getElementById("result");
    resultBox.innerHTML = "";

    let lines = text.split(/\n+/);

    for (let line of lines) {
        let words = line.split(/\s+/);
        let lineDiv = document.createElement("div");

        for (let word of words) {
            let clean = word.toLowerCase().replace(/[^а-яёa-zіїєґ']/gi, "");
            if (!clean) continue;

            let lang = detectLanguage(clean);
            let syllables = splitIntoSyllables(clean, lang);

            let stressPos = STRESS_DICT[clean] || 1; // если нет — ставим на первый слог

            syllables.forEach((syll, i) => {
                let span = document.createElement("span");
                span.classList.add("syllable");
                if (i + 1 === stressPos) span.classList.add("stressed");
                span.textContent = syll;
                lineDiv.appendChild(span);
            });
        }

        resultBox.appendChild(lineDiv);
    }
});