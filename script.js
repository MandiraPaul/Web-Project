/**
 * Function to handle page transitions
 * @param {string} pageId - The ID of the section to display
 */
function showPage(pageId) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. Show the selected page
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
    }

    // 3. Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Function to populate and open the Location Dive page
 */
function openLocationDive(title, score, img, vibe, analysis) {
    document.getElementById('dive-title').innerText = title;
    document.getElementById('dive-score-badge').innerText = "AI Score: " + score;
    document.getElementById('dive-img').src = img;
    document.getElementById('dive-vibe-type').innerText = "Vibe: " + vibe;
    document.getElementById('dive-analysis-text').innerText = analysis;

    // Switch to the Dive Page
    showPage('location-dive');
}

// Initial setup on page load
window.onload = function() {
    console.log("VibeGuide AI System Initialized...");
    
    // Start explicitly with the Dashboard as requested
    showPage('home');
};