async function run() {
  await PoemAnalyzer.loadDict();

  const text = document.getElementById("input").value;
  const result = PoemAnalyzer.analyzePoem(text);

  const out = document.getElementById("out");
  out.innerHTML = "";

  for (const r of result) {
    const div = document.createElement("div");
    div.className = "line";

    div.innerHTML = `
<b>${r.line}</b><br>
слогов: ${r.syllables}<br>
метр: ${r.bestMeter} (${(r.score * 100).toFixed(1)}%)<br>
ритм: ${r.rhythm}
    `;

    out.appendChild(div);
  }
}