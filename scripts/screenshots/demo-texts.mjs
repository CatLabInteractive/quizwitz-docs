// The demo quiz in the screenshots. Everything here is made up: no real
// users, quizzes or email addresses. Tower names stay as they are.
// Columns: world quiz, round "Humanity", question, tournament quiz,
// Emerald quiz, "Round 1", live example, demo profile.
const rows = {
	en: ['Beautiful World Quiz', 'Humanity', 'What is the tallest man-made structure on earth?', 'The Greatest QuizWitz Quiz', 'Emerald theme tutorial', 'Round 1', 'QuizWitz Live example', 'Demo profile'],
	nl: ['Mooie wereldquiz', 'De mens', 'Wat is het hoogste bouwwerk ter wereld?', 'De grootste QuizWitz-quiz', 'Uitleg Emerald-thema', 'Ronde 1', 'Voorbeeld QuizWitz Live', 'Demoprofiel'],
	fr: ['Quiz Merveilles du monde', 'L\'humanité', 'Quelle est la plus haute construction du monde ?', 'Le plus grand quiz QuizWitz', 'Tutoriel du thème Emerald', 'Manche 1', 'Exemple QuizWitz Live', 'Profil de démo'],
	es: ['Quiz Un mundo hermoso', 'La humanidad', '¿Cuál es la construcción más alta del mundo?', 'El gran quiz de QuizWitz', 'Tutorial del tema Emerald', 'Ronda 1', 'Ejemplo de QuizWitz Live', 'Perfil de demostración'],
	hi: ['खूबसूरत दुनिया क्विज़', 'मानवता', 'दुनिया की सबसे ऊँची मानव निर्मित संरचना कौन सी है?', 'सबसे बड़ा QuizWitz क्विज़', 'Emerald थीम ट्यूटोरियल', 'राउंड 1', 'QuizWitz Live उदाहरण', 'डेमो प्रोफ़ाइल'],
	it: ['Quiz Mondo meraviglioso', 'L\'umanità', 'Qual è la costruzione più alta del mondo?', 'Il più grande quiz QuizWitz', 'Tutorial del tema Emerald', 'Round 1', 'Esempio QuizWitz Live', 'Profilo demo'],
	pt: ['Quiz Mundo maravilhoso', 'A humanidade', 'Qual é a construção mais alta do mundo?', 'O maior quiz QuizWitz', 'Tutorial do tema Emerald', 'Ronda 1', 'Exemplo QuizWitz Live', 'Perfil de demonstração'],
	bg: ['Куиз Красив свят', 'Човечеството', 'Коя е най-високата постройка в света?', 'Най-големият QuizWitz куиз', 'Урок за темата Emerald', 'Рунд 1', 'Пример за QuizWitz Live', 'Демо профил'],
	cs: ['Kvíz Krásný svět', 'Lidstvo', 'Která stavba je nejvyšší na světě?', 'Největší kvíz QuizWitz', 'Návod k motivu Emerald', 'Kolo 1', 'Ukázka QuizWitz Live', 'Ukázkový profil'],
	da: ['Smukke verden-quiz', 'Menneskeheden', 'Hvad er verdens højeste bygningsværk?', 'Den største QuizWitz-quiz', 'Guide til Emerald-temaet', 'Runde 1', 'QuizWitz Live-eksempel', 'Demoprofil'],
	de: ['Quiz Schöne Welt', 'Die Menschheit', 'Was ist das höchste Bauwerk der Welt?', 'Das größte QuizWitz-Quiz', 'Anleitung zum Emerald-Theme', 'Runde 1', 'QuizWitz Live Beispiel', 'Demoprofil'],
	el: ['Κουίζ Όμορφος κόσμος', 'Η ανθρωπότητα', 'Ποια είναι η ψηλότερη κατασκευή στον κόσμο;', 'Το μεγαλύτερο κουίζ QuizWitz', 'Οδηγός θέματος Emerald', 'Γύρος 1', 'Παράδειγμα QuizWitz Live', 'Προφίλ επίδειξης'],
	fi: ['Kaunis maailma -visa', 'Ihmiskunta', 'Mikä on maailman korkein rakennelma?', 'Suurin QuizWitz-visa', 'Emerald-teeman opas', 'Kierros 1', 'QuizWitz Live -esimerkki', 'Demoprofiili'],
	hu: ['Gyönyörű világ kvíz', 'Az emberiség', 'Melyik a világ legmagasabb építménye?', 'A legnagyobb QuizWitz kvíz', 'Emerald téma útmutató', '1. forduló', 'QuizWitz Live példa', 'Demóprofil'],
	ko: ['아름다운 세계 퀴즈', '인류', '세계에서 가장 높은 건축물은 무엇일까요?', '최고의 QuizWitz 퀴즈', 'Emerald 테마 안내', '라운드 1', 'QuizWitz Live 예시', '데모 프로필'],
	no: ['Vakre verden-quiz', 'Menneskeheten', 'Hva er verdens høyeste byggverk?', 'Den største QuizWitz-quizen', 'Veiledning for Emerald-temaet', 'Runde 1', 'QuizWitz Live-eksempel', 'Demoprofil'],
	pl: ['Quiz Piękny świat', 'Ludzkość', 'Jaka jest najwyższa budowla na świecie?', 'Największy quiz QuizWitz', 'Poradnik motywu Emerald', 'Runda 1', 'Przykład QuizWitz Live', 'Profil demo'],
	sk: ['Kvíz Krásny svet', 'Ľudstvo', 'Ktorá stavba je najvyššia na svete?', 'Najväčší kvíz QuizWitz', 'Návod k téme Emerald', 'Kolo 1', 'Ukážka QuizWitz Live', 'Ukážkový profil'],
	sv: ['Vackra världen-quiz', 'Mänskligheten', 'Vilket är världens högsta byggnadsverk?', 'Det största QuizWitz-quizet', 'Guide till Emerald-temat', 'Runda 1', 'QuizWitz Live-exempel', 'Demoprofil'],
	tr: ['Güzel Dünya Quizi', 'İnsanlık', 'Dünyanın en yüksek yapısı hangisidir?', 'En büyük QuizWitz quizi', 'Emerald teması rehberi', 'Tur 1', 'QuizWitz Live örneği', 'Demo profili'],
	uk: ['Квіз Прекрасний світ', 'Людство', 'Яка найвища споруда у світі?', 'Найбільший квіз QuizWitz', 'Посібник з теми Emerald', 'Раунд 1', 'Приклад QuizWitz Live', 'Демопрофіль'],
};

export function demoTexts(lang) {
	const [world, humanity, question, tournament, emerald, round1, live, profile] = rows[lang] ?? rows.en;
	return { world, humanity, question, tournament, emerald, round1, live, profile, options: ['Burj Khalifa', 'Eiffel Tower', 'Shanghai Tower', 'CN Tower'] };
}
