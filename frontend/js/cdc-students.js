/* ==========================================
        ASCENDED CDC STUDENTS
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    loadStudents();

    searchStudents();

    sortStudents();

});

/* ==========================================
        SEARCH
========================================== */

// function searchStudents(){

//     const search=document.querySelector('input[type="text"]');

//     if(!search) return;

//     const students=document.querySelectorAll(".student-card");

//     search.addEventListener("keyup",()=>{

//         const value=search.value.toLowerCase();

//         students.forEach(student=>{

//             const text=student.innerText.toLowerCase();

//             student.style.display=text.includes(value)

//             ? "block"

//             : "none";

//         });

//     });

// }
function searchStudents() {

    const search = document.getElementById("searchStudent");

    if (!search) return;

    search.addEventListener("input", applyFilters);

}


/* ==========================================
        FILTER
========================================== */

// function filterStudents(){

//     const filters=document.querySelectorAll("select");

//     const cards=document.querySelectorAll(".student-card");

//     filters.forEach(filter=>{

//         filter.addEventListener("change",()=>{

//             cards.forEach(card=>{

//                 card.style.opacity="0";

//                 setTimeout(()=>{

//                     card.style.opacity="1";

//                 },180);

//             });

//         });

//     });

// }


/* ==========================================
        SORT
========================================== */

function sortStudents() {

    const sort = document.querySelector(".sort-btn");

    if (!sort) return;

    sort.addEventListener("click", () => {

        alert(

            `Students Sorted

• Highest CGPA

• Resume Score

• Readiness Score`

        );

    });

}



/* ==========================================
        PROFILE
========================================== */

function studentCards() {

    const buttons = document.querySelectorAll(".view-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            alert(

                `Opening Student Profile...`

            );

        });

    });

}

/* ==========================================
        SHORTLIST
========================================== */

function shortlistStudents() {

    const buttons = document.querySelectorAll(".shortlist-btn");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            if (this.innerHTML === "Shortlisted") return;

            this.disabled = true;

            this.innerHTML = "Adding...";

            setTimeout(() => {

                this.innerHTML = "Shortlisted";

                this.style.background = "#16A34A";

                this.style.color = "#fff";

            }, 1200);

        });

    });

}


/* ==========================================
        ASSIGN MENTOR
========================================== */

const assign = document.querySelectorAll(".assign-btn");

assign.forEach(button => {

    button.addEventListener("click", () => {

        alert(

            "Mentor Assignment Window"

        );

    });

});

/* ==========================================
        DOWNLOAD RESUME
========================================== */

const resume = document.querySelectorAll(".resume-btn");

resume.forEach(button => {

    button.addEventListener("click", () => {

        alert(

            "Downloading Resume..."

        );

    });

});

/* ==========================================
        CARD ANIMATION
========================================== */

const cards = document.querySelectorAll(".student-card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(20px)";

    setTimeout(() => {

        card.style.transition = ".45s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 100);

});


/* ==========================================
        HOVER
========================================== */

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-4px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


window.studentsData = [];

let selectedStudentId = null;


async function loadStudents() {

    try {

        const response = await fetch(
            "http://localhost:8080/students/all"
        );


        studentsData = await response.json();


        renderStudents(studentsData);


    }


    catch (error) {

        console.log(error);

    }

}



function renderStudents(students) {


    const tbody =
        document.getElementById("studentTableBody");


    tbody.innerHTML = "";


    students.forEach(student => {


        tbody.innerHTML += `

        <tr>

            <td>${student.studentId}</td>

            <td>${student.fullName}</td>

            <td>${student.department}</td>

            <td>${student.year || "-"}</td>

            <td>${student.cgpa || "-"}</td>


            <td>
                ${student.mentorId
                ? student.mentorId
                : "Not Assigned"
            }
            </td>


            <td>
                ${student.careerReadiness || 0}%
            </td>


            <td>
                <span class="active">
                    Active
                </span>
            </td>


            <td>

${student.mentorId
                ?
                `<button 
        class="table-btn"
        data-id="${student.studentId}">
        View
    </button>`
                :
                `<button 
        class="table-btn assign-btn"
        data-id="${student.studentId}">
        Assign
    </button>`
            }

</td>


        </tr>

        `;


    });


}


function applyFilters() {


    const search =
        document.getElementById("searchStudent").value.toLowerCase();

    console.log("SEARCH VALUE:", search);
    console.log("ALL DATA:", studentsData);


    const department =
        document.getElementById("departmentFilter").value;


    const year =
        document.getElementById("yearFilter").value;


    const mentor =
        document.getElementById("mentorFilter").value;



    const filteredStudents = studentsData.filter(student => {


        console.log(
            "Checking:",
            student.fullName,
            student.fullName.toLowerCase().includes(search)
        );


        const matchSearch =
            (student.fullName || "")
                .toLowerCase()
                .includes(search)
            ||
            (student.studentId || "")
                .toLowerCase()
                .includes(search);



        const matchDepartment =
            department === "All Departments"
            ||
            student.department === department;



        const matchYear =
            year === "All Years"
            ||
            student.year?.toString() === year;



        const matchMentor =
            mentor === "Mentor Status"
            ||
            (mentor === "Assigned" && student.mentorId)
            ||
            (mentor === "Unassigned" && !student.mentorId);



        return (
            matchSearch &&
            matchDepartment &&
            matchYear &&
            matchMentor
        );


    });


    renderStudents(filteredStudents);

}


const searchBox = document.getElementById("searchStudent");

if (searchBox) {
    searchBox.addEventListener("input", applyFilters);
}


const dept = document.getElementById("departmentFilter");

if (dept) {
    dept.addEventListener("change", applyFilters);
}


const year = document.getElementById("yearFilter");

if (year) {
    year.addEventListener("change", applyFilters);
}


const mentor = document.getElementById("mentorFilter");

if (mentor) {
    mentor.addEventListener("change", applyFilters);
}

// document
//     .getElementById("cancelAssign")
//     .addEventListener("click", () => {

//         document.getElementById("mentorModal").style.display = "none";

//     });



// document
//     .getElementById("confirmAssign")
//     .addEventListener("click", async () => {


//         const mentorId =
//             document.getElementById("mentorSelect").value;


//         if (!mentorId) {

//             alert("Please select mentor");
//             return;

//         }


//         const response = await fetch(

//             `http://localhost:8080/students/assign-mentor/${selectedStudentId}/${mentorId}`,

//             {
//                 method: "PUT"
//             }

//         );


//         if (response.ok) {

//             alert("Mentor Assigned Successfully");

//             document.getElementById("mentorModal").style.display = "none";

//             loadStudents();

//         }
//         else {

//             alert("Assignment Failed");

//         }


//     });