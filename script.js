const emojiBody = document.getElementById('emoji-body');
const searchInput = document.getElementById('search-input');

let emojiList = [];

// Fetch data from the URL
async function fetchEmojis() {
    try {
        const response = await fetch('https://akhil-06.github.io/emoji_project/emojiList.js');
        const dataText = await response.text();
        
        // Cleaning the JS file string to turn it into valid JSON
        const jsonString = dataText
            .replace("export const emojiList = ", "")
            .replace("const emojiList = ", "")
            .trim()
            .replace(/;$/, "");
        
        emojiList = JSON.parse(jsonString);
        
        // Initial Display
        renderTable(emojiList);
    } catch (error) {
        console.error("Error loading emojis:", error);
    }
}

// Function to render table rows
function renderTable(data) {
    emojiBody.innerHTML = ""; // Clear table

    data.forEach(item => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td class="emoji-char">${item.emoji}</td>
            <td class="aliases">${item.aliases.join(", ")}</td>
            <td class="description">${item.description}</td>
        `;

        emojiBody.appendChild(row);
    });
}

// Search/Filter Functionality
searchInput.addEventListener('keyup', () => {
    const query = searchInput.value.toLowerCase();

    const filtered = emojiList.filter(item => {
        return (
            item.description.toLowerCase().includes(query) ||
            item.aliases.some(alias => alias.toLowerCase().includes(query)) ||
            item.tags.some(tag => tag.toLowerCase().includes(query))
        );
    });

    renderTable(filtered);
});

// Start the app
fetchEmojis();