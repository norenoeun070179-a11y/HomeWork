// Student Management - CRUD with JavaScript
// 1. Load data from array to table  2. Add  3. Edit  4. Update  5. Delete

let students = [
  { id: 1, name: "sok", age: 20, gender: "Male" },
  { id: 2, name: "mady", age: 25, gender: "Female" }
];

let nextId = 3;
let editingId = null;

const form = document.getElementById("studentForm");
const idInput = document.getElementById("studentId");
const nameInput = document.getElementById("studentName");
const ageInput = document.getElementById("studentAge");
const genderInput = document.getElementById("studentGender");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tbody = document.getElementById("studentTableBody");
const emptyMsg = document.getElementById("emptyMsg");

// 1. Load data from array to table
function renderTable() {
  tbody.innerHTML = "";

  students.forEach(function (s) {
    const tr = document.createElement("tr");
    if (s.id === editingId) {
      tr.className = "editing";
    }

    const cells = [s.id, s.name, s.age, s.gender];
    cells.forEach(function (value) {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    const actionTd = document.createElement("td");
    const wrap = document.createElement("div");
    wrap.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "icon-btn";
    editBtn.title = "Edit";
    editBtn.textContent = "\u270E";
    editBtn.addEventListener("click", function () {
      editStudent(s.id);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "icon-btn delete";
    delBtn.title = "Delete";
    delBtn.textContent = "\u{1F5D1}";
    delBtn.addEventListener("click", function () {
      deleteStudent(s.id);
    });

    wrap.appendChild(editBtn);
    wrap.appendChild(delBtn);
    actionTd.appendChild(wrap);
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  });

  emptyMsg.hidden = students.length > 0;
}

function resetForm() {
  editingId = null;
  form.reset();
  idInput.value = "";
  submitBtn.textContent = "Add Student";
  cancelBtn.hidden = true;
  renderTable();
}

// 2. Add to table
function addStudent(name, age, gender) {
  students.push({ id: nextId++, name: name, age: age, gender: gender });
}

// 3. Edit - fill the form with the selected row
function editStudent(id) {
  const s = students.find(function (item) {
    return item.id === id;
  });
  if (!s) return;

  editingId = id;
  idInput.value = s.id;
  nameInput.value = s.name;
  ageInput.value = s.age;
  genderInput.value = s.gender;
  submitBtn.textContent = "Update Student";
  cancelBtn.hidden = false;
  renderTable();
  nameInput.focus();
}

// 4. Update - save changes of the selected row
function updateStudent(id, name, age, gender) {
  const s = students.find(function (item) {
    return item.id === id;
  });
  if (!s) return;
  s.name = name;
  s.age = age;
  s.gender = gender;
}

// 5. Delete
function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) return;
  students = students.filter(function (item) {
    return item.id !== id;
  });
  if (editingId === id) {
    resetForm();
  } else {
    renderTable();
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const age = parseInt(ageInput.value, 10);
  const gender = genderInput.value;

  if (!name || isNaN(age) || !gender) {
    alert("Please fill in all fields.");
    return;
  }

  if (editingId === null) {
    addStudent(name, age, gender);
  } else {
    updateStudent(editingId, name, age, gender);
  }
  resetForm();
});

cancelBtn.addEventListener("click", resetForm);

renderTable();