const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.onclick = function() {
  if (input.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = input.value;

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.className = "delete";
  delBtn.onclick = function(e) {
    e.stopPropagation(); // stop click from marking checked
    li.remove();
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
  input.value = "";
};

// Mark Task Done
taskList.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  }
});

// Add with Enter Key
input.addEventListener("keyup", function(e) {
  if (e.key === "Enter") {
    addBtn.click();
  }
});
