const input = document.getElementById("wordInput");
const resultDiv = document.getElementById("result");

// Search on Enter key
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchWord();
    }
});

function searchWord() {
    const word = input.value.trim();

    // Empty input handling
    if (word === "") {
        alert("Please enter a word");
        return;
    }

    resultDiv.innerHTML = "Loading...";

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Word not found");
            }
            return response.json();
        })
        .then(data => {
            displayResult(data);
        })
        .catch(error => {
            resultDiv.innerHTML = `<p style="color:red;">Word not found. Please try another word.</p>`;
        });
}

function displayResult(data) {
    const entry = data[0];
    const meaning = entry.meanings[0];
    const definition = meaning.definitions[0];

    const phonetic = entry.phonetic || "Not available";
    const example = definition.example || "Example not available";

    // Find audio pronunciation
    let audioUrl = "";
    if (entry.phonetics) {
        for (let item of entry.phonetics) {
            if (item.audio) {
                audioUrl = item.audio;
                break;
            }
        }
    }

    resultDiv.innerHTML = `
        <p><strong>Word:</strong> ${entry.word}</p>
        <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
        <p><strong>Meaning:</strong> ${definition.definition}</p>
        <p><strong>Example:</strong> ${example}</p>
        <p><strong>Phonetic:</strong> ${phonetic}</p>
        ${
            audioUrl
                ? `<button class="audio-btn" onclick="playAudio('${audioUrl}')">▶️ Play Audio</button>`
                : `<p><strong>Audio:</strong> Not available</p>`
        }
    `;
}

function playAudio(url) {
    const audio = new Audio(url);
    audio.play();
}