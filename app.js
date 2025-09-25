const listContainer = document.getElementById("list-container");
const inputBox = document.getElementById("input-box");
function addTask() {
  if (inputBox.value === "") {
    alert("You must write smth, buddy!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    updatePercentage();
  }
  inputBox.value = "";
}

listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      updatePercentage();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      updatePercentage();
    }
  },
  false
);

const percentage = document.getElementById("percentage");

function updatePercentage() {
  const totalTasks = listContainer.getElementsByTagName("li").length;
  if (totalTasks === 0) {
    percentage.textContent = 0 + "%";
    return;
  }

  const done = listContainer.querySelectorAll("li.checked").length;
  const percent = Math.round((done / totalTasks) * 100);
  percentage.textContent = percent + "%";
}
