/* ==========================================
        ASSIGNED STUDENTS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadAssignedStudents();

    searchStudents();

    filterStudents();

    animateCards();

    reviewButtons();

    viewResume();

});

function searchStudents() {

    const search = document.querySelector('input[type="text"]');

    if (!search) return;

    const students = document.querySelectorAll(".student-card");

    search.addEventListener("keyup", () => {

        const value = search.value.toLowerCase();

        students.forEach(student => {

            const text = student.innerText.toLowerCase();

            student.style.display = text.includes(value)
                ? "block"
                : "none";

        });

    });

}

function filterStudents() {

    const filters = document.querySelectorAll("select");

    const students = document.querySelectorAll(".student-card");

    filters.forEach(filter => {

        filter.addEventListener("change", () => {

            students.forEach(student => {

                student.style.opacity = "0";

                setTimeout(() => {

                    student.style.opacity = "1";

                }, 200);

            });

        });

    });

}

function animateCards() {

    const cards = document.querySelectorAll(".student-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = ".4s";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 120);

    });

}

function reviewButtons() {

    const buttons = document.querySelectorAll(".review-btn");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            if (this.innerHTML === "Reviewed") return;

            this.disabled = true;

            this.innerHTML = "Opening...";

            setTimeout(() => {

                this.innerHTML = "Reviewed";

                this.style.background = "#16A34A";

                this.style.color = "#fff";

            }, 1200);

        });

    });

}

function viewResume() {

    const buttons = document.querySelectorAll(".resume-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            alert("Resume Viewer");

        });

    });

}

const students = document.querySelectorAll(".student-card");

students.forEach(student => {

    student.addEventListener("mouseenter", () => {

        student.style.transition = ".3s";

        student.style.transform = "translateY(-4px)";

    });

    student.addEventListener("mouseleave", () => {

        student.style.transform = "translateY(0)";

    });

});

async function loadAssignedStudents() {

    const mentorId = localStorage.getItem("mentorId");

    if (!mentorId) return;

    try {

        const response = await fetch(
            `http://localhost:8080/students/mentor/${mentorId}`
        );

        const students = await response.json();

        const container = document.getElementById("studentsContainer");

        container.innerHTML = "";


        students.forEach(student => {

            container.innerHTML += `

            <div class="student-card">

                <div class="student-header">

                    <img src="../images/iconn.svg" alt="Student">

                    <div>

                        <h3>${student.fullName}</h3>

                        <p>Student ID : ${student.studentId}</p>

                        <p>${student.department} • Year ${student.year}</p>

                    </div>

                </div>


                <div class="student-details">

                    <div class="detail">

                        <span>Career Readiness</span>

                        <strong>${student.careerReadiness}%</strong>

                    </div>


                    <div class="detail">

                        <span>CGPA</span>

                        <strong>${student.cgpa}</strong>

                    </div>


                    <div class="detail">

                        <span>Email</span>

                        <strong>${student.email}</strong>

                    </div>

                </div>


                <div class="student-actions">

                    <button class="profile-btn"
onclick="viewStudent('${student.studentId}')">

    View Profile

</button>


                    <button class="resume-btn">
                        Resume
                    </button>


                    <button class="review-btn">
                        Review
                    </button>

                </div>

            </div>

            `;

        });


        reviewButtons();
        viewResume();
        animateCards();


    }

    catch(error){

        console.log(error);

    }

}

function viewStudent(studentId){

    localStorage.setItem(
        "viewStudentId",
        studentId
    );


    window.location.href =
    "student-profile.html";

}