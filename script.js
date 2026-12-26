
// ======================================
// STUDENT MANAGEMENT SYSTEM
// ======================================


// Get HTML elements

const studentForm = document.getElementById("studentForm");

const studentTable = document.getElementById("studentTable");

const totalElement = document.getElementById("totalStudents");

const activeElement = document.getElementById("activeStudents");

const inactiveElement = document.getElementById("inactiveStudents");

const searchInput = document.getElementById("searchStudent");

const topSearch = document.getElementById("topSearch");


// Get form inputs

const nameInput = document.getElementById("studentName");

const rollInput = document.getElementById("rollNumber");

const emailInput = document.getElementById("email");

const phoneInput = document.getElementById("phone");

const departmentInput = document.getElementById("department");

const yearInput = document.getElementById("year");


// Initial student data

let students = JSON.parse(localStorage.getItem("students")) || [];


// Editing student ID

let editId = null;


// ======================================
// SAVE STUDENTS IN LOCAL STORAGE
// ======================================

function saveStudents() {

    localStorage.setItem("students", JSON.stringify(students));

}


// ======================================
// UPDATE STUDENT COUNTS
// ======================================

function updateCounts() {

    let total = students.length;

    let active = students.filter(student =>
        student.status === "Active"
    ).length;

    let inactive = students.filter(student =>
        student.status === "Inactive"
    ).length;


    totalElement.innerText = total;

    activeElement.innerText = active;

    inactiveElement.innerText = inactive;

    document.getElementById("recordCount").innerText =
        total + " Records";

}


// ======================================
// DISPLAY STUDENTS IN TABLE
// ======================================

function displayStudents(data = students) {

    studentTable.innerHTML = "";

    if (data.length === 0) {

        studentTable.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:30px;">
                    No student records found.
                </td>
            </tr>
        `;

    }


    data.forEach(function(student) {

        let row = document.createElement("tr");

        // Create student information safely
        let studentCell = document.createElement("td");

        let info = document.createElement("div");
        info.className = "student-info";

        let avatar = document.createElement("div");
        avatar.className = "student-avatar avatar-1";

        avatar.innerText = student.name.charAt(0).toUpperCase();

        let details = document.createElement("div");

        let studentName = document.createElement("h4");
        studentName.innerText = student.name;

        let studentEmail = document.createElement("p");
        studentEmail.innerText = student.email;

        details.append(studentName, studentEmail);

        info.append(avatar, details);

        studentCell.appendChild(info);


        // Other cells

        let rollCell = document.createElement("td");
        rollCell.innerText = student.roll;

        let departmentCell = document.createElement("td");
        departmentCell.innerText = student.department;

        let yearCell = document.createElement("td");
        yearCell.innerText = student.year;


        // Status

        let statusCell = document.createElement("td");

        let status = document.createElement("span");

        status.className = student.status === "Active"
            ? "status active-status"
            : "status inactive-status";

        status.innerText = student.status;

        statusCell.appendChild(status);


        // Action buttons

        let actionCell = document.createElement("td");

        let editButton = document.createElement("button");

        editButton.className = "action-btn";

        editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';

        editButton.title = "Edit student";

        editButton.addEventListener("click", function() {
            editStudent(student.id);
        });


        let deleteButton = document.createElement("button");

        deleteButton.className = "action-btn delete-btn";

        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteButton.title = "Delete student";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });


        let toggleButton = document.createElement("button");

        toggleButton.className = "action-btn";

        toggleButton.innerHTML =
            '<i class="fa-solid fa-power-off"></i>';

        toggleButton.title = "Change student status";

        toggleButton.addEventListener("click", function() {
            toggleStatus(student.id);
        });


        actionCell.append(editButton, deleteButton, toggleButton);


        // Add all cells to row

        row.append(
            studentCell,
            rollCell,
            departmentCell,
            yearCell,
            statusCell,
            actionCell
        );

        studentTable.appendChild(row);

    });


    document.getElementById("tableInfo").innerText =
        "Showing " + data.length + " of " + students.length + " students";

}


// ======================================
// ADD OR UPDATE STUDENT
// ======================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    let name = nameInput.value.trim();

    let roll = rollInput.value.trim();

    let email = emailInput.value.trim();

    let phone = phoneInput.value.trim();

    let department = departmentInput.value;

    let year = yearInput.value;


    // Check duplicate roll number

    let duplicate = students.some(function(student) {

        return student.roll.toLowerCase() === roll.toLowerCase()
            && student.id !== editId;

    });


    if (duplicate) {

        alert("This roll number already exists!");

        return;

    }


    // UPDATE STUDENT

    if (editId !== null) {

        let student = students.find(s => s.id === editId);

        student.name = name;

        student.roll = roll;

        student.email = email;

        student.phone = phone;

        student.department = department;

        student.year = year;


        alert("Student updated successfully!");

        editId = null;

        document.getElementById("formTitle").innerText =
            "Student Registration";

        document.getElementById("submitBtn").innerHTML =
            '<i class="fa-solid fa-plus"></i> Register Student';

    }


    // ADD NEW STUDENT

    else {

        let newStudent = {

            id: Date.now(),

            name: name,

            roll: roll,

            email: email,

            phone: phone,

            department: department,

            year: year,

            status: "Active"

        };


        students.push(newStudent);

        alert("Student registered successfully!");

    }


    // Save and refresh

    saveStudents();

    updateCounts();

    displayStudents();

    studentForm.reset();

});


// ======================================
// DELETE STUDENT
// ======================================

function deleteStudent(id) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );


    if (confirmDelete) {

        students = students.filter(function(student) {

            return student.id !== id;

        });


        saveStudents();

        updateCounts();

        displayStudents();

        alert("Student deleted successfully!");

    }

}


// ======================================
// EDIT STUDENT
// ======================================

function editStudent(id) {

    let student = students.find(s => s.id === id);


    if (!student) return;


    nameInput.value = student.name;

    rollInput.value = student.roll;

    emailInput.value = student.email;

    phoneInput.value = student.phone;

    departmentInput.value = student.department;

    yearInput.value = student.year;


    editId = id;


    document.getElementById("formTitle").innerText =
        "Update Student Information";

    document.getElementById("submitBtn").innerHTML =
        '<i class="fa-solid fa-pen"></i> Update Student';


    document.getElementById("registration").scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// CHANGE STUDENT STATUS
// ======================================

function toggleStatus(id) {

    let student = students.find(s => s.id === id);


    if (student) {

        student.status = student.status === "Active"
            ? "Inactive"
            : "Active";


        saveStudents();

        updateCounts();

        displayStudents();

    }

}


// ======================================
// SEARCH STUDENTS
// ======================================

function searchStudents() {

    let value = searchInput.value.toLowerCase().trim();


    let filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(value) ||

            student.roll.toLowerCase().includes(value) ||

            student.department.toLowerCase().includes(value);

    });


    displayStudents(filteredStudents);

}


searchInput.addEventListener("input", searchStudents);


// Top search also works

topSearch.addEventListener("input", function() {

    searchInput.value = topSearch.value;

    searchStudents();

});


// ======================================
// RESET FORM
// ======================================

studentForm.addEventListener("reset", function() {

    editId = null;

    document.getElementById("formTitle").innerText =
        "Student Registration";

    document.getElementById("submitBtn").innerHTML =
        '<i class="fa-solid fa-plus"></i> Register Student';

});


// ======================================
// INITIALIZE APPLICATION
// ======================================

updateCounts();

displayStudents();
