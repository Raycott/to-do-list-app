// Create variables for DOM elements
const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

addTaskButton.addEventListener('click', function() {
    // Get the task text from the input field
    const taskText = taskInput.value.trim();
    // Check if the input is empty
    if (taskText === '') {
        // Alert the user to enter a task
        alert("You must add a task!");
    } else {
        // Create a new list item for the task
        let li = document.createElement('li');
        li.textContent = taskText;
        // Create a span element for the delete button
        let span = document.createElement('span');
        span.textContent = "\u00D7"; // Unicode for multiplication sign (×)
        li.appendChild(span);
        //Add whole list item to the task list
        taskList.appendChild(li);

        // Save the updated task list to local storage
        saveData();
    }

        // Clear the input field
        taskInput.value = '';
       
});

// Event delegation for task list
taskList.addEventListener('click', function(event) {
    // Check if the clicked element is a delete button
    if (event.target.tagName === 'SPAN') {
        // Remove the corresponding task item
        event.target.parentElement.remove();
        // Save the updated task list to local storage
        saveData();
    } else if (event.target.tagName === 'LI') {
        // Toggle the 'checked' class to mark the task as completed
        event.target.classList.toggle('checked');
        // Save the updated task list to local storage
        saveData();
    }
});

//Save data to local storage
function saveData() {
    localStorage.setItem("data", taskList.innerHTML);
}

function showTask() {
    //Grab data from local storage and display it in the task list
    const savedData = localStorage.getItem("data");
    // Check if there is any saved data
    if (savedData) {
        taskList.innerHTML = savedData;
    }   
}

// Call showTask to display saved tasks when the page loads
showTask();