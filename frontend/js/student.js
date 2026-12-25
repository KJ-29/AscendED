const forms = document.querySelectorAll("form");

const steps = document.querySelectorAll(".step");

const bars = document.querySelectorAll(".bar");

const stepText = document.querySelector(".steptext");

const nextBtns = document.querySelectorAll(".next");

const backBtns = document.querySelectorAll(".back");

const finishBtn = document.querySelector(".finish");

let current = 0;



// ---------------- SHOW STEP ----------------

function showStep(index) {

    forms.forEach(form => form.classList.add("hide"));

    forms[index].classList.remove("hide");



    steps.forEach((step, i) => {

        if (i <= index) {

            step.classList.add("active");

        } else {

            step.classList.remove("active");

        }

    });



    bars.forEach((bar, i) => {

        if (i < index) {

            bar.classList.add("active");

        } else {

            bar.classList.remove("active");

        }

    });



    const titles = [

        "Academic Details",

        "Career Details",

        "Resume Upload",

        "Account Setup"

    ];



    stepText.textContent = `Step ${index + 1} of 4 • ${titles[index]}`;

}



// ---------------- VALIDATE CURRENT STEP ----------------

function validateStep() {

    const currentForm = forms[current];

    const fields = currentForm.querySelectorAll("input, select, textarea");



    let valid = true;



    fields.forEach(field => {



        // Checkbox handled separately

        if (field.type === "checkbox") return;



        // Resume Upload

        if (field.type === "file") {

            if (field.files.length === 0) {

                alert("Please upload your resume.");

                valid = false;

            }

            return;

        }



        if (field.value.trim() === "") {

            field.style.borderColor = "#EF4444";

            valid = false;

        }

        else {

            field.style.borderColor = "#E5E7EB";

        }

    });



    if (!valid) {

        alert("Please fill all the required fields.");

    }



    return valid;

}



// ---------------- NEXT ----------------

nextBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        if (!validateStep()) return;



        if (current < forms.length - 1) {

            current++;

            showStep(current);

        }

    });

});



// ---------------- PREVIOUS ----------------

backBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        if (current > 0) {

            current--;

            showStep(current);

        }

    });

});



// ---------------- FINISH ----------------

finishBtn.addEventListener("click", function (e) {

    e.preventDefault();



    if (!validateStep()) return;



    const password = forms[3].querySelectorAll('input[type="password"]')[0];

    const confirmPassword = forms[3].querySelectorAll('input[type="password"]')[1];



    if (password.value.length < 6) {

        alert("Password must be at least 6 characters long.");

        return;

    }



    if (password.value !== confirmPassword.value) {

        alert("Passwords do not match.");

        return;

    }



    const agree = document.getElementById("agree");



    if (!agree.checked) {

        alert("Please accept the Terms & Conditions.");

        return;

    }

    const student = {

    fullName: document.getElementById("fullName").value,

    enrollmentNo: document.getElementById("enrollmentNo").value,

    email: document.getElementById("email").value,

    password: document.getElementById("password").value,

    phone: document.getElementById("phone").value,

    department: document.getElementById("department").value,

    year: parseInt(document.getElementById("year").value),

    cgpa: parseFloat(document.getElementById("cgpa").value),

    linkedin: document.getElementById("linkedin").value,

    github: document.getElementById("github").value,

    portfolio: "",

    resume: document.getElementById("resume").files[0]?.name || ""

};

fetch("http://localhost:8080/students/register", {

    method: "POST",

    headers: {

        "Content-Type": "application/json"

    },

    body: JSON.stringify(student)

})

.then(response => {

    if(!response.ok){

        throw new Error("Registration Failed");

    }

    return response.json();

})

.then(data => {

    localStorage.setItem("studentId", data.studentId);

    localStorage.setItem("enrollmentNo", student.enrollmentNo);

    window.location.href = "registration.html";

})

.catch(error => {

    alert(error.message);

});



    

});



// ---------------- INITIAL STEP ----------------

showStep(0);

const resumeInput = document.getElementById("resume");
const resumeStatus = document.getElementById("resumeStatus");

resumeInput.addEventListener("change", function () {

    if(this.files.length > 0){

        resumeStatus.classList.add("success");

        resumeStatus.innerHTML =
        "✅ " + this.files[0].name + " selected successfully";

    }

    else{

        resumeStatus.classList.remove("success");

        resumeStatus.innerHTML = "No file selected";

    }

});

