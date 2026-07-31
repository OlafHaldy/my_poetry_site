function splitIntoSyllables(word, lang) {
    const vowels = lang === "uk"
        ? "аеєиіїоуюя"
        : "аеёиоуыэюя";

    let syllables = [];
    let current = "";

    for (let i = 0; i < word.length; i++) {
        let c = word[i];
        current += c;

        if (vowels.includes(c.toLowerCase())) {
            syllables.push(current);
            current = "";
        }
    }

    if (current.length > 0) syllables[syllables.length - 1] += current;

    return syllables;
}