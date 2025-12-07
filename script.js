let students = ["אריאל", "אור", "ארתור"];

const nameInput = document.getElementById("nameInput");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");
const studentsList = document.getElementById("studentsList");

function renderStudents(filter = "") {
  studentsList.innerHTML = "";

  students
    .filter((name) => name.includes(filter))
    .forEach((name, index) => {
      const li = document.createElement("li");
      li.textContent = name;

      const del = document.createElement("span");
      del.textContent = "מחק";
      del.className = "delete-btn";
      del.onclick = () => {
        students.splice(index, 1);
        renderStudents(searchInput.value);
      };

      li.appendChild(del);
      studentsList.appendChild(li);
    });
}

addBtn.onclick = () => {
  const name = nameInput.value.trim();
  if (!name) return;

  students.push(name);
  nameInput.value = "";
  renderStudents(searchInput.value);
};

searchInput.oninput = () => {
  renderStudents(searchInput.value);
};

renderStudents();
