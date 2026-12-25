const student = document.getElementById("studentBtn");
const mentor = document.getElementById("mentorBtn");
const cdc = document.getElementById("cdcBtn");

const label = document.getElementById("idLabel");
const input = document.getElementById("idInput");

const form = document.querySelector("form");

student.onclick = function () {

    student.classList.add("active");
    mentor.classList.remove("active");
    cdc.classList.remove("active");

    label.innerHTML = "Student ID";
    input.placeholder = "Enter Student ID";

}

mentor.onclick = function () {

    mentor.classList.add("active");
    student.classList.remove("active");
    cdc.classList.remove("active");

    label.innerHTML = "Mentor ID";
    input.placeholder = "Enter Mentor ID";

}

cdc.onclick = function () {

    cdc.classList.add("active");
    student.classList.remove("active");
    mentor.classList.remove("active");

    label.innerHTML = "CDC ID";
    input.placeholder = "Enter CDC ID";

}

/* ---------- LOGIN ---------- */

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const id = document.getElementById("idInput").value;

    const password = document.getElementById("password").value;

    // ---------------- STUDENT LOGIN ----------------

    if (student.classList.contains("active")) {

        const response = await fetch("http://localhost:8080/students/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                studentId: id,

                password: password

            })

        });

        if (response.ok) {

            const data = await response.json();

            localStorage.setItem("studentId", data.studentId);
            localStorage.setItem("studentName", data.fullName);
            localStorage.setItem("department", data.department);
            localStorage.setItem("year", data.year);
            localStorage.setItem("cgpa", data.cgpa);
            localStorage.setItem("careerReadiness", data.careerReadiness);

            window.location.href = "student-dashboard.html";

        }

        else {

            alert("Invalid Student ID or Password");

        }

    }

    // ---------------- MENTOR ----------------

    else if (mentor.classList.contains("active")) {

        const response = await fetch(
            "http://localhost:8080/mentor/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    mentorId: id,
                    password: password
                })
            }
        );

        if (!response.ok) {

            alert("Invalid Mentor ID or Password");
            return;

        }

        const data = await response.json();

        localStorage.setItem("mentorId", data.mentorId);
        localStorage.setItem("mentorName", data.fullName);
        localStorage.setItem("mentorDepartment", data.department);
        localStorage.setItem("mentorDesignation", data.designation);

        window.location.href = "mentor-dashboard.html";

    }



       // ---------------- CDC ----------------

else if (cdc.classList.contains("active")) {

    try {

        const response = await fetch(
            "http://localhost:8080/cdc/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cdcId: id,
                    password: password
                })
            }
        );

        if (!response.ok) {
            alert("Invalid CDC ID or Password");
            return;
        }

        const cdcData = await response.json();

        if (cdcData && cdcData.cdcId) {

            localStorage.setItem(
                "cdcId",
                cdcData.cdcId
            );

            window.location.href = "cdc-dashboard.html";

        } else {

            alert("Invalid CDC ID or Password");

        }

    } catch (error) {

        console.log("CDC Login Error:", error);

        alert("Unable to connect to server");

    }
}

});