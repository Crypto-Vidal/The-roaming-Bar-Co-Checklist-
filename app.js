// The Roaming Bar Co. Checklist Tracker
// Data Structure and Application Logic

// Initial Checklist Data
const checklistData = {
    'legal-compliance': [
        {
            id: 'legal-1',
            title: 'Secure all required licenses and permits',
            details: 'Ensure all bartending and alcohol service licenses are current and compliant with local regulations. Coordinate with venues to manage necessary permits.',
            completed: false,
            notes: ''
        },
        {
            id: 'legal-2',
            title: 'Obtain full liability coverage',
            details: 'Secure insurance that protects the business, guests, and venues throughout every event.',
            completed: false,
            notes: ''
        },
        {
            id: 'legal-3',
            title: 'Certify all staff (ServSafe)',
            details: 'Ensure all staff are ServSafe certified and follow strict sanitation protocols and responsible alcohol service practices.',
            completed: false,
            notes: ''
        }
    ],
    'branding-equipment': [
        {
            id: 'brand-1',
            title: 'Finalize the mobile bar design and build',
            details: 'Ensure the bar is flexible, adapts to any space (indoor/outdoor), and is hand-built with a quality wood/stained finish.',
            completed: false,
            notes: ''
        },
        {
            id: 'brand-2',
            title: 'Acquire core equipment',
            details: 'Purchase all necessary items for a "Full bar setup & teardown," including professional bar tools, glassware, and storage.',
            completed: false,
            notes: ''
        },
        {
            id: 'brand-3',
            title: 'Install ambient LED lighting',
            details: 'Set up customizable LED lighting to create atmosphere and match event themes.',
            completed: false,
            notes: ''
        },
        {
            id: 'brand-4',
            title: 'Set up digital menu display',
            details: 'Acquire and install a mounted screen for digital menus, brand messaging, or visual elements.',
            completed: false,
            notes: ''
        }
    ],
    'service-pricing': [
        {
            id: 'service-1',
            title: 'Define the core service offering',
            details: 'Confirm focus on premium mobile bartending for intimate gatherings of 30–75 guests with flexible 2–4 hour service windows.',
            completed: false,
            notes: ''
        },
        {
            id: 'service-2',
            title: 'Finalize package details and pricing',
            details: 'Document the exact inclusions for the Base ($750/2 hrs), Signature ($1,200/3 hrs), and Premium ($1,800/4 hrs) packages.',
            completed: false,
            notes: ''
        },
        {
            id: 'service-3',
            title: 'Establish add-on pricing',
            details: 'Confirm pricing for Additional Bartender ($200/hr), Custom Cocktail Mix, and Enhanced Ambiance.',
            completed: false,
            notes: ''
        },
        {
            id: 'service-4',
            title: 'Curate the cocktail menu',
            details: 'Develop a collection of 20–30 classic and contemporary cocktails and establish a process for creating seasonal specialty drinks.',
            completed: false,
            notes: ''
        }
    ],
    'sales-infrastructure': [
        {
            id: 'sales-1',
            title: 'Create the "Quick Form" for inquiries',
            details: 'Develop an online form to capture essential event details: date, guest count, location, and vision.',
            completed: false,
            notes: ''
        },
        {
            id: 'sales-2',
            title: 'Develop a detailed proposal template',
            details: 'Create a template for the "detailed proposal with package recommendations and pricing" to be sent within 24 hours of inquiry.',
            completed: false,
            notes: ''
        },
        {
            id: 'sales-3',
            title: 'Establish a consultation process',
            details: 'Define the optional consultation to customize the experience, discuss menu preferences, and finalize details.',
            completed: false,
            notes: ''
        }
    ],
    'booking-process': [
        {
            id: 'booking-1',
            title: 'Step 1: Receive Quick Form Submission',
            details: 'Capture event details: date, guest count, location, and vision.',
            completed: false,
            notes: ''
        },
        {
            id: 'booking-2',
            title: 'Step 2: Generate and send detailed proposal',
            details: 'Send the proposal with package recommendations and pricing within 24 hours of the inquiry.',
            completed: false,
            notes: ''
        },
        {
            id: 'booking-3',
            title: 'Step 3: Conduct Optional Consultation',
            details: 'Meet with the client to customize the experience, discuss menu preferences, and finalize all details.',
            completed: false,
            notes: ''
        },
        {
            id: 'booking-4',
            title: 'Step 4: Secure the booking',
            details: 'Finalize the contract and payment to ensure the process is "seamless and stress-free".',
            completed: false,
            notes: ''
        }
    ],
    'operational-workflow': [
        {
            id: 'ops-1',
            title: 'Pre-Event: Finalize all event details',
            details: 'Confirm final guest count, alcohol requirements, and the event timeline.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-2',
            title: 'Pre-Event: Coordinate with the venue',
            details: 'Review logistics and coordinate all necessary details with the event venue.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-3',
            title: 'Setup: Arrive early for setup',
            details: 'Ensure ample time to arrange the bar, install lighting, organize garnishes, and create an inviting atmosphere.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-4',
            title: 'Setup: Execute bar setup',
            details: 'Complete the "Full bar setup & teardown" as per the package.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-5',
            title: 'Service: Deliver exceptional service',
            details: 'Serve drinks with personality, manage the pace and energy of the bar, and ensure every guest feels attended to. Uphold the signature promise: "We carry the night".',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-6',
            title: 'Teardown: Complete breakdown and cleanup',
            details: 'Ensure a complete breakdown and cleanup, leaving no trace except great memories.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-7',
            title: 'Follow-up: Gather feedback',
            details: 'Collect feedback from the client and/or venue.',
            completed: false,
            notes: ''
        },
        {
            id: 'ops-8',
            title: 'Follow-up: Send a thank you',
            details: 'Send a thank you note or email to the client.',
            completed: false,
            notes: ''
        }
    ],
    'social-media': [
        {
            id: 'social-1',
            title: 'Maintain active social media presence',
            details: 'Post event inspiration, behind-the-scenes glimpses, and cocktail features to connect with the audience. (Daily/Weekly)',
            completed: false,
            notes: ''
        }
    ],
    'partner-development': [
        {
            id: 'partner-1',
            title: 'Target and identify new partners (Weekly)',
            details: 'Focus on event venues, planners, and corporate clients who align with the premium positioning.',
            completed: false,
            notes: ''
        },
        {
            id: 'partner-2',
            title: 'Evaluate potential partners (Weekly)',
            details: 'Research potential partners\' online presence to identify collaboration opportunities.',
            completed: false,
            notes: ''
        },
        {
            id: 'partner-3',
            title: 'Generate customized insights (Weekly)',
            details: 'Prepare materials showing how The Roaming Bar Co. enhances a partner\'s event offerings.',
            completed: false,
            notes: ''
        },
        {
            id: 'partner-4',
            title: 'Develop explainer content (Weekly)',
            details: 'Share a professional explainer showcasing services, bar design, and client experiences.',
            completed: false,
            notes: ''
        },
        {
            id: 'partner-5',
            title: 'Execute email campaigns (Weekly)',
            details: 'Run email campaigns highlighting mutual benefits and partnership opportunities.',
            completed: false,
            notes: ''
        },
        {
            id: 'partner-6',
            title: 'Schedule follow-up calls (Weekly)',
            details: 'Connect via call or video to explore collaboration and build lasting relationships.',
            completed: false,
            notes: ''
        }
    ],
    'daily-operations': [
        {
            id: 'daily-1',
            title: 'Monitor and respond to all inquiries',
            details: 'Ensure all Quick Form submissions are reviewed and proposals are sent within the 24-hour window.',
            completed: false,
            notes: ''
        },
        {
            id: 'daily-2',
            title: 'Review upcoming event logistics',
            details: 'Check timelines, alcohol requirements, and venue coordination for all booked events.',
            completed: false,
            notes: ''
        }
    ]
};

// Application State
let appState = {
    checklist: {},
    vault: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initializeTabs();
    initializePhaseToggles();
    renderChecklist();
    renderVault();
    updateProgress();
    setupVaultListeners();
});

// Load State from LocalStorage
function loadState() {
    const savedState = localStorage.getItem('roamingBarChecklist');
    if (savedState) {
        appState = JSON.parse(savedState);
    } else {
        // Initialize with default data
        Object.keys(checklistData).forEach(category => {
            checklistData[category].forEach(item => {
                appState.checklist[item.id] = {
                    completed: false,
                    notes: ''
                };
            });
        });
        appState.vault = [];
        saveState();
    }
}

// Save State to LocalStorage
function saveState() {
    localStorage.setItem('roamingBarChecklist', JSON.stringify(appState));
}

// Tab Functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            // Remove active class from all tabs
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

// Phase Toggle Functionality
function initializePhaseToggles() {
    const phaseHeaders = document.querySelectorAll('.phase-header');
    phaseHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const phaseId = header.getAttribute('data-phase');
            const phaseContent = document.getElementById(phaseId);

            header.classList.toggle('collapsed');
            phaseContent.classList.toggle('collapsed');
        });
    });
}

// Render Checklist
function renderChecklist() {
    Object.keys(checklistData).forEach(category => {
        const container = document.getElementById(category);
        if (!container) return;

        container.innerHTML = '';

        checklistData[category].forEach(item => {
            const itemState = appState.checklist[item.id] || { completed: false, notes: '' };
            const itemElement = createChecklistItem(item, itemState);
            container.appendChild(itemElement);
        });
    });
}

// Create Checklist Item Element
function createChecklistItem(item, state) {
    const div = document.createElement('div');
    div.className = `checklist-item ${state.completed ? 'completed' : ''}`;
    div.setAttribute('data-id', item.id);

    div.innerHTML = `
        <div class="item-header">
            <div class="checkbox ${state.completed ? 'checked' : ''}" data-id="${item.id}"></div>
            <div class="item-title ${state.completed ? 'completed' : ''}">${item.title}</div>
            <div class="expand-toggle">▼</div>
        </div>
        <div class="item-details">
            <p>${item.details}</p>
            <div class="notes-section">
                <label class="notes-label">Notes:</label>
                <textarea class="notes-textarea" data-id="${item.id}" placeholder="Add your notes here...">${state.notes}</textarea>
            </div>
        </div>
    `;

    // Checkbox click event
    const checkbox = div.querySelector('.checkbox');
    checkbox.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCheckbox(item.id);
    });

    // Expand/collapse event
    const header = div.querySelector('.item-header');
    const toggle = div.querySelector('.expand-toggle');
    const details = div.querySelector('.item-details');

    header.addEventListener('click', (e) => {
        if (e.target.classList.contains('checkbox')) return;
        details.classList.toggle('expanded');
        toggle.classList.toggle('expanded');
    });

    // Notes textarea event
    const textarea = div.querySelector('.notes-textarea');
    textarea.addEventListener('input', (e) => {
        updateNotes(item.id, e.target.value);
    });

    return div;
}

// Toggle Checkbox
function toggleCheckbox(itemId) {
    if (!appState.checklist[itemId]) {
        appState.checklist[itemId] = { completed: false, notes: '' };
    }

    appState.checklist[itemId].completed = !appState.checklist[itemId].completed;
    saveState();
    renderChecklist();
    updateProgress();
}

// Update Notes
function updateNotes(itemId, notes) {
    if (!appState.checklist[itemId]) {
        appState.checklist[itemId] = { completed: false, notes: '' };
    }

    appState.checklist[itemId].notes = notes;
    saveState();
}

// Update Progress Bar
function updateProgress() {
    const totalItems = Object.keys(appState.checklist).length;
    const completedItems = Object.values(appState.checklist).filter(item => item.completed).length;
    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Complete (${completedItems}/${totalItems})`;
}

// Vault Functionality
function setupVaultListeners() {
    const addCategoryBtn = document.getElementById('addCategoryBtn');
    addCategoryBtn.addEventListener('click', showAddCategoryModal);
}

// Render Vault
function renderVault() {
    const container = document.getElementById('vaultCategories');

    if (appState.vault.length === 0) {
        container.innerHTML = '<div class="empty-state">No categories yet. Click "+ Add Category" to create one.</div>';
        return;
    }

    container.innerHTML = '';

    appState.vault.forEach((category, index) => {
        const categoryElement = createVaultCategory(category, index);
        container.appendChild(categoryElement);
    });
}

// Create Vault Category Element
function createVaultCategory(category, index) {
    const div = document.createElement('div');
    div.className = 'vault-category';

    const itemsHTML = category.items.length > 0
        ? category.items.map((item, itemIndex) => `
            <div class="vault-item">
                <div class="vault-item-content">
                    ${item.startsWith('http')
                        ? `<a href="${item}" target="_blank" class="vault-item-link">${item}</a>`
                        : item}
                </div>
                <button class="btn-delete-item" onclick="deleteVaultItem(${index}, ${itemIndex})">✕</button>
            </div>
        `).join('')
        : '<div class="empty-state">No items yet.</div>';

    div.innerHTML = `
        <div class="vault-category-header">
            <div class="vault-category-title">${category.name}</div>
            <div class="vault-category-actions">
                <button class="btn-small" onclick="addVaultItem(${index})">+ Add Item</button>
                <button class="btn-small btn-delete" onclick="deleteVaultCategory(${index})">Delete</button>
            </div>
        </div>
        <div class="vault-items">
            ${itemsHTML}
        </div>
    `;

    return div;
}

// Show Add Category Modal
function showAddCategoryModal() {
    const categoryName = prompt('Enter category name:');
    if (categoryName && categoryName.trim()) {
        appState.vault.push({
            name: categoryName.trim(),
            items: []
        });
        saveState();
        renderVault();
    }
}

// Add Vault Item
function addVaultItem(categoryIndex) {
    const item = prompt('Enter item (text or link):');
    if (item && item.trim()) {
        appState.vault[categoryIndex].items.push(item.trim());
        saveState();
        renderVault();
    }
}

// Delete Vault Category
function deleteVaultCategory(categoryIndex) {
    if (confirm('Are you sure you want to delete this category and all its items?')) {
        appState.vault.splice(categoryIndex, 1);
        saveState();
        renderVault();
    }
}

// Delete Vault Item
function deleteVaultItem(categoryIndex, itemIndex) {
    appState.vault[categoryIndex].items.splice(itemIndex, 1);
    saveState();
    renderVault();
}

// Make functions globally available
window.addVaultItem = addVaultItem;
window.deleteVaultCategory = deleteVaultCategory;
window.deleteVaultItem = deleteVaultItem;
