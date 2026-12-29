let students = [];

function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let department = document.getElementById("department").value;
    let email = document.getElementById("email").value;

    if (name === "" || roll === "" || department === "" || email === "") {
        alert("Please fill all the fields");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        department: department,
        email: email
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
}

function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach((student, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.department}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });
}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}

function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("department").value = student.department;
    document.getElementById("email").value = student.email;

    students.splice(index, 1);

    displayStudents();
}
