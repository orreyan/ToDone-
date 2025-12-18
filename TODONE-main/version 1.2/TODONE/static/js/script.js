document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle
    const menuButton = document.querySelector('.menu-button');
    const menuDropdown = document.querySelector('.menu-dropdown');

    if (menuButton && menuDropdown) {
        menuButton.addEventListener('click', function() {
            menuDropdown.classList.toggle('active');
        });

        document.addEventListener('click', function(event) {
            if (!menuButton.contains(event.target) && !menuDropdown.contains(event.target)) {
                menuDropdown.classList.remove('active');
            }
        });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('.material-symbols-rounded') : null;
    const themeText = themeToggle ? themeToggle.querySelector('span:not(.material-symbols-rounded)') : null;

    // Initialize theme based on saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (themeIcon && themeText && savedTheme === 'dark') {
            themeIcon.textContent = 'light_mode';
            themeText.textContent = 'Light Mode';
        }
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeIcon && themeText) {
                themeIcon.textContent = 'light_mode';
                themeText.textContent = 'Light Mode';
            }
            localStorage.setItem('theme', 'dark');
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);

            if (themeIcon && themeText) {
                if (newTheme === 'dark') {
                    themeIcon.textContent = 'light_mode';
                    themeText.textContent = 'Light Mode';
                } else {
                    themeIcon.textContent = 'dark_mode';
                    themeText.textContent = 'Dark Mode';
                }
            }

            menuDropdown.classList.remove('active');
        });
    }

    // Add Task Modal
    const addTaskButton = document.getElementById('addTaskButton');
    const addTaskModal = document.getElementById('addTaskModal');
    const cancelTaskButton = document.getElementById('cancelTask');

    if (addTaskButton && addTaskModal) {
        addTaskButton.addEventListener('click', function() {
            addTaskModal.classList.add('active');
            const inputField = addTaskModal.querySelector('input[name="content"]');
            if (inputField) {
                setTimeout(() => inputField.focus(), 100);
            }
        });

        if (cancelTaskButton) {
            cancelTaskButton.addEventListener('click', function() {
                addTaskModal.classList.remove('active');
                const form = addTaskModal.querySelector('form');
                if (form) form.reset();
            });
        }

        addTaskModal.addEventListener('click', function(event) {
            if (event.target === addTaskModal) {
                addTaskModal.classList.remove('active');
                const form = addTaskModal.querySelector('form');
                if (form) form.reset();
            }
        });
    }
});

// Function to toggle task completion status
function toggleTask(taskId) {
    window.location.href = `/toggle_task/${taskId}`;
}

// Function to make task content editable
function makeEditable(element) {
    const titleSpan = element.querySelector('.task-title');
    const descSpan = element.querySelector('.task-description');
    const form = element.querySelector('form');
    const titleInput = form.querySelector('input[name="content"]');
    const descInput = form.querySelector('textarea[name="description"]');
    
    if (titleSpan && form && titleInput) {
        // Hide spans
        titleSpan.style.display = 'none';
        if (descSpan) descSpan.style.display = 'none';
        
        // Show form
        form.style.display = 'block';
        
        // Set initial height for textarea to match content
        if (descInput) {
            descInput.style.height = 'auto';
            descInput.style.height = Math.max(40, descInput.scrollHeight) + 'px';
            
            // Auto-resize as user types
            descInput.addEventListener('input', function() {
                this.style.height = 'auto';
                this.style.height = (this.scrollHeight) + 'px';
            });
        }
        
        // Focus on title input
        titleInput.focus();
        
        // Position cursor at the end of the text
        const textLength = titleInput.value.length;
        titleInput.setSelectionRange(textLength, textLength);
        
        // Prevent form submission when pressing Enter in the title field
        titleInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (descInput) {
                    descInput.focus(); // Move focus to description instead of submitting
                } else {
                    form.submit();
                }
            }
            
            // Cancel edit on Escape key
            if (e.key === 'Escape') {
                cancelEdit();
            }
        });
        
        // Allow multiline in description, submit on Ctrl+Enter
        if (descInput) {
            descInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && e.ctrlKey) {
                    e.preventDefault();
                    form.submit();
                    return;
                }
                
                // Cancel edit on Escape key
                if (e.key === 'Escape') {
                    cancelEdit();
                }
            });
            
            // Add a visible submit button for mobile users
            const submitBtn = document.createElement('button');
            submitBtn.type = 'submit';
            submitBtn.className = 'btn-primary save-edit-btn';
            submitBtn.textContent = 'Save';
            form.appendChild(submitBtn);
        }
        
        // Don't submit form immediately when focus is lost
        // This gives user time to edit both fields
        let blurTimeout;
        form.addEventListener('focusout', function(e) {
            // Clear any existing timeout
            if (blurTimeout) clearTimeout(blurTimeout);
            
            // Only submit if the related target is outside the form
            if (!form.contains(e.relatedTarget)) {
                // Add a small delay before submitting
                blurTimeout = setTimeout(() => {
                    // Check if the form is still in the DOM before submitting
                    if (form.isConnected) {
                        form.submit();
                    }
                }, 300);
            }
        });
        
        function cancelEdit() {
            titleSpan.style.display = 'block';
            if (descSpan) descSpan.style.display = 'block';
            form.style.display = 'none';
            
            // Remove any added buttons
            const saveBtn = form.querySelector('.save-edit-btn');
            if (saveBtn) form.removeChild(saveBtn);
        }
    }
}