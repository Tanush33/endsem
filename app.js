// Sample "lessons" and "projects" data to show in your sections
const lessons = [
  "Renewable Energy Basics",
  "Waste Reduction Techniques",
  "Eco-friendly Lifestyle Choices"
];
const projects = [
  "Build a Solar Panel Model",
  "Organize a Plastic Recycling Drive"
];

// Utility for navigation between sections
function showSection(name) {
  document.querySelectorAll('.section').forEach(section => {
    section.style.display = 'none';
  });
  document.getElementById(name).style.display = 'block';
}

// Initial population of lists
function loadLists() {
  const lessonList = document.getElementById("lesson-list");
  lessons.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    lessonList.appendChild(li);
  });

  const projectList = document.getElementById("project-list");
  projects.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    projectList.appendChild(li);
  });
}

// Activate "Home" section on load and display lists
document.addEventListener("DOMContentLoaded", () => {
  showSection('home');
  loadLists();
});