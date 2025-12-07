let students = ["אור", "אריאל", "ארתור"];

const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const studentsList = document.getElementById("studentsList");

function renderStudents() {
  studentsList.innerHTML = "";

  students.forEach((name, index) => {
    const li = document.createElement("li");
    li.textContent = name;

    const del = document.createElement("span");
    del.textContent = "מחק";
    del.className = "delete-btn";
    del.onclick = () => {
      students.splice(index, 1);
      renderStudents();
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
  renderStudents();
};

renderStudents();
