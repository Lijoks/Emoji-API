const emojiContainer = document.getElementById('emoji-container');
const searchInput = document.getElementById('search-input');

let emojiList = []; 

async function fetchEmojis() {
    try {
        const response = await fetch('https://akhil-06.github.io/emoji_project/emojiList.js');
        const dataText = await response.text();
        
        // This part cleans the .js file string so we can use it as JSON
        const jsonString = dataText.replace("export const emojiList = ", "").replace("const emojiList = ", "").trim().replace(/;$/, "");
        emojiList = JSON.parse(jsonString);

        displayEmojis(emojiList); 
    } catch (error) {
        console.error("Error fetching emojis:", error);
    }
}

//  emoji.emoji and emoji.description
function displayEmojis(list) {
    emojiContainer.innerHTML = ''; 

    list.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('emoji-card');
        
        card.onclick = () => {
            navigator.clipboard.writeText(item.emoji);
            alert(`Copied ${item.emoji} to clipboard!`);
        };

        // item.emoji = the icon | item.description = the text name
        card.innerHTML = `
            <span>${item.emoji}</span>
            <p>${item.description}</p>
        `;
        emojiContainer.appendChild(card);
    });
}


searchInput.addEventListener('keyup', (e) => {
    const searchValue = e.target.value.toLowerCase();

    const filteredEmojis = emojiList.filter(item => {
        return item.description.toLowerCase().includes(searchValue) || 
               item.tags.some(tag => tag.toLowerCase().includes(searchValue)) ||
               item.aliases.some(alias => alias.toLowerCase().includes(searchValue));
    });

    displayEmojis(filteredEmojis);
});

window.onload = fetchEmojis;