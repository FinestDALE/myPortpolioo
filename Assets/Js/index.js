// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
function updateThemeIcon() {
  const icon = themeToggle.querySelector('i');
  if (html.getAttribute('data-theme') === 'light') {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  } else {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
}

// Initialize icon on page load
updateThemeIcon();

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon();
});

// Function to view Resume in a new tab
function viewResume() {
  const resumePath = './Assets/VILLAROSA_GLENNDEL-%20Resume.pdf';
  window.open(resumePath, '_blank');
}

// Function to download Resume
function downloadResume() {
  const resumePath = './Assets/VILLAROSA_GLENNDEL-%20Resume.pdf';
  const link = document.createElement('a');
  link.href = resumePath;
  link.download = 'My_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Function to view CV in a new tab
function viewCV() {
  const cvPath = './Assets/CV.pdf';
  window.open(cvPath, '_blank');
}

// Function to download CV
function downloadCV() {
  const cvPath = './Assets/CV.pdf';
  const link = document.createElement('a');
  link.href = cvPath;
  link.download = 'My_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
