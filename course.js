// Get references to HTML elements
const modulesList = document.getElementById('create course');
const addModuleBtn = document.getElementById('addModuleBtn');
const publishBtn = document.getElementById('publishBtn');
let moduleCount = 0;

// Add module functionality
addModuleBtn.onclick = function() {
  moduleCount++;
  const moduleDiv = document.createElement('div');
  moduleDiv.className = 'module-item';
  moduleDiv.innerText = 'Module ' + moduleCount + ': New Module';
  modulesList.appendChild(moduleDiv);
};

// Publish course functionality
publishBtn.onclick = function() {
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  if (!title || !description || moduleCount === 0) {
    alert('Please fill in the course title, description, and add at least one module.');
    return;
  }
  alert('Course "' + title + '" published with ' + moduleCount + ' module(s)!');
  // You could send data to a server or reset the form here
};
