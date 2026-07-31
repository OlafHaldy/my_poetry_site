// Формат: "слово": номер ударного слога (1-based)
const STRESS_DICT = {
    "молоко": 3,
    "вода": 2,
    "тропа": 2,
    "собака": 2,

    "країна": 3,
    "дорога": 2,
    "вода": 2,
    "зоря": 2
};

// Упрощённая авто-детекция языка
function detectLanguage(word) {
    if (/[ієїґ]/i.test(word)) return "uk";
    if (/[ёыэ]/i.test(word)) return "ru";
    return "ru"; // по умолчанию
}