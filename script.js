
const moodBtn = document.getElementById('mood-shifter');
const themes = [
    'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)', // Romantic
    'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', // Calm
    'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', // Fresh
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', // Energetic
    '#f1f5f9' // Reset to Default
];

let themeCounter = 0;

if (moodBtn) {
    moodBtn.addEventListener('click', () => {
        themeCounter = (themeCounter + 1) % themes.length;
        document.body.style.background = themes[themeCounter];
        
        console.log(`%c System: Environment shifted to vibe #${themeCounter} `, 'background: #6366f1; color: #fff;');
    });
}


async function fetchCommunityMoods() {
    // Target the container already present in your HTML
    const apiContainer = document.getElementById('api-container');
    
    if (!apiContainer) return;

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
        const logs = await response.json();

        
        apiContainer.innerHTML = ''; 

        logs.forEach((log) => {
            const logCard = document.createElement('div');
            logCard.className = 'api-card';
            

            const moodTags = ['Reflective', 'Inspired', 'Energetic', 'Thoughtful'];
            const randomTag = moodTags[Math.floor(Math.random() * moodTags.length)];

            // Injecting the enhanced HTML content
            logCard.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <span style="background: #e0e7ff; color: #4338ca; padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: bold;">
                        ${randomTag}
                    </span>
                    <span style="font-size: 0.75rem; color: #94a3b8;">Just now</span>
                </div>
                <h4 style="margin: 0 0 10px 0; text-transform: capitalize; color: #1e293b;">${log.title.slice(0, 20)}</h4>
                <p style="font-size: 0.9rem; color: #64748b; line-height: 1.6; margin-bottom: 15px;">
                    "${log.body.slice(0, 100)}..."
                </p>
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 15px 0;">
                <div style="font-size: 0.8rem; color: #4f46e5; font-weight: 600;">
                    User #${log.id} • Global Participant
                </div>
            `;

            apiContainer.appendChild(logCard);
        });

    } catch (error) {
        console.error("Vibe Sync Error:", error);
        apiContainer.innerHTML = `<p style="text-align: center; color: #ef4444; grid-column: 1/-1;">Vibe synchronization failed. Check your connection.</p>`;
    }
}


document.addEventListener('DOMContentLoaded', fetchCommunityMoods);

const moodForm = document.getElementById('mood-form');
const successNote = document.getElementById('form-success');

if (moodForm) {
    moodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
       
        const nameInput = document.getElementById('username');
        if (nameInput.value.trim() === "") {
            showError('username', true);
            isValid = false;
        } else {
            showError('username', false);
        }


        const moodSelect = document.getElementById('user-mood');
        if (moodSelect.value === "") {
            showError('user-mood', true);
            isValid = false;
        } else {
            showError('user-mood', false);
        }

        // 3. Validate Message Length
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim().length < 10) {
            showError('message', true);
            isValid = false;
        } else {
            showError('message', false);
        }

        
        if (isValid) {
            console.log("Form Submitted Successfully:", {
                name: nameInput.value,
                mood: moodSelect.value,
                message: messageInput.value
            });

            // Show success and reset form
            moodForm.style.display = 'none';
            successNote.style.display = 'block';
            
            // Optional: Re-show form after 3 seconds
            setTimeout(() => {
                moodForm.reset();
                moodForm.style.display = 'block';
                successNote.style.display = 'none';
            }, 4000);
        }
    });
}


function showError(fieldId, isError) {
    const field = document.getElementById(fieldId);
    const parent = field.parentElement;
    if (isError) {
        parent.classList.add('invalid');
    } else {
        parent.classList.remove('invalid');
    }
}