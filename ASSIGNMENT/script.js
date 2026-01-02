const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-btn');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    
    // Optional: Change the icon direction
    if (sidebar.classList.contains('collapsed')) {
        toggleBtn.classList.replace('fa-arrow-circle-left', 'fa-arrow-circle-right');
    } else {
        toggleBtn.classList.replace('fa-arrow-circle-right', 'fa-arrow-circle-left');
    }
});