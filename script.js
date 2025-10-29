// Array of hobbies/interests
const hobbies = [
    'Reading sci-fi novels',
    'Playing guitar',
    'Hiking in the mountains',
    'Photography',
    'Cooking international cuisine',
    'Learning new programming languages',
    'Gaming',
    'Traveling to new places',
    'Painting and drawing',
    'Playing chess'
];

// Variable definitions
let profileName = 'John Doe';
let profileTitle = 'Web Developer';

// Get DOM elements
const nameInput = document.getElementById('nameInput');
const titleInput = document.getElementById('titleInput');
const updateBtn = document.getElementById('updateBtn');
const profileNameEl = document.getElementById('profileName');
const profileTitleEl = document.getElementById('profileTitle');
const hobbyBtn = document.getElementById('hobbyBtn');
const currentHobbyEl = document.getElementById('currentHobby');
const viewBtn = document.getElementById('viewBtn');
const viewCountEl = document.getElementById('viewCount');

// Function to update profile information with validation
function updateProfile() {
    // Get input values
    const newName = nameInput.value.trim();
    const newTitle = titleInput.value.trim();
    
    // Control flow with error handling
    if (newName === '' && newTitle === '') {
        alert('Please enter at least one field to update!');
        return;
    }
    
    // Update name if provided
    if (newName !== '') {
        profileName = newName;
        profileNameEl.textContent = profileName;
        profileNameEl.style.animation = 'none';
        setTimeout(() => {
            profileNameEl.style.animation = 'slideIn 0.5s ease-out';
        }, 10);
    }
    
    // Update title if provided
    if (newTitle !== '') {
        profileTitle = newTitle;
        profileTitleEl.textContent = profileTitle;
        profileTitleEl.style.animation = 'none';
        setTimeout(() => {
            profileTitleEl.style.animation = 'slideIn 0.5s ease-out';
        }, 10);
    }
    
    // Clear input fields
    nameInput.value = '';
    titleInput.value = '';
    
    // Success feedback
    console.log(`Profile updated: ${profileName}, ${profileTitle}`);
}

// Function to get random hobby using array methods
const getRandomHobby = () => {
    // Use Math.random() with array length to get random index
    const randomIndex = Math.floor(Math.random() * hobbies.length);
    return hobbies[randomIndex];
};

// Function to display random hobby
const showRandomHobby = () => {
    const hobby = getRandomHobby();
    currentHobbyEl.textContent = hobby;
    
    // Add animation effect
    currentHobbyEl.style.animation = 'none';
    setTimeout(() => {
        currentHobbyEl.style.animation = 'slideIn 0.5s ease-out';
    }, 10);
};

// Closure for profile view counter
const createViewCounter = () => {
    let count = 0;
    
    // Return a function that has access to count variable
    return () => {
        count++;
        viewCountEl.textContent = count;
        
        // Add animation effect
        viewCountEl.style.transform = 'scale(1.3)';
        viewCountEl.style.transition = 'transform 0.3s';
        
        setTimeout(() => {
            viewCountEl.style.transform = 'scale(1)';
        }, 300);
        
        return count;
    };
};

// Create the view counter function using closure
const incrementViews = createViewCounter();

// Event Listeners using arrow functions
updateBtn.addEventListener('click', () => {
    updateProfile();
});

// Allow Enter key to submit in input fields
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        updateProfile();
    }
});

titleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        updateProfile();
    }
});

hobbyBtn.addEventListener('click', () => {
    showRandomHobby();
});

viewBtn.addEventListener('click', () => {
    incrementViews();
});

// Optional: Demonstrate different array methods
console.log('Available hobbies:', hobbies);

// Using filter (example)
const hobbyFilter = (searchTerm) => {
    return hobbies.filter(hobby => 
        hobby.toLowerCase().includes(searchTerm.toLowerCase())
    );
};

// Using map (example)
const hobbyLengths = hobbies.map(hobby => ({
    hobby: hobby,
    length: hobby.length
}));

console.log('Hobby lengths:', hobbyLengths);

// Using forEach (example)
console.log('All hobbies:');
hobbies.forEach((hobby, index) => {
    console.log(`${index + 1}. ${hobby}`);
});

// Optional: Add a welcome message
console.log('Welcome to the Interactive Profile Card!');
console.log('Try updating your name and title, viewing random hobbies, and incrementing the view counter.');

