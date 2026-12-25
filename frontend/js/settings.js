/* ==========================================
            ASCENDED SETTINGS
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    loadSettings();

    passwordValidation();

    toggleAnimation();

    validateEmail();

});

/* ==========================================
        PASSWORD VALIDATION
========================================== */

function passwordValidation(){

    const passwords=document.querySelectorAll('input[type="password"]');

    const update=document.querySelector(".primary-btn");

    if(passwords.length<3 || !update) return;

    update.addEventListener("click",(e)=>{

        e.preventDefault();

        const current=passwords[0].value.trim();

        const newPass=passwords[1].value.trim();

        const confirm=passwords[2].value.trim();

        if(current===""){

            alert("Enter current password.");

            return;

        }

        if(newPass.length<8){

            alert("New password should contain at least 8 characters.");

            return;

        }

        if(newPass!==confirm){

            alert("Passwords do not match.");

            return;

        }

        update.innerHTML="Updating...";

        update.disabled=true;

        setTimeout(()=>{

            update.innerHTML="Password Updated ✓";

        },1200);

        setTimeout(()=>{

            update.innerHTML="Update Password";

            update.disabled=false;

            passwords.forEach(input=>input.value="");

        },2500);

    });

}

/* ==========================================
        EMAIL
========================================== */

function validateEmail(){

    const email=document.querySelector('input[type="email"]');

    if(!email) return;

    email.addEventListener("blur",()=>{

        const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email.value==="") return;

        if(!regex.test(email.value)){

            alert("Invalid Email Address");

            email.focus();

        }

    });

}

/* ==========================================
        TOGGLES
========================================== */

function toggleAnimation(){

    const toggles=document.querySelectorAll('input[type="checkbox"]');

    toggles.forEach(toggle=>{

        toggle.addEventListener("change",()=>{

            if(toggle.checked){

                console.log("Enabled");

            }

            else{

                console.log("Disabled");

            }

        });

    });

}

/* ==========================================
        SAVE SETTINGS
========================================== */

async function saveSettings(){

    const student={

        studentId:
        document.getElementById("studentId").value,

        enrollmentNo:
        document.getElementById("enrollmentNo").value,

        email:
        document.getElementById("email").value,

        phone:
        document.getElementById("phone").value

    };

    const response = await fetch(
        "http://localhost:8080/students/update",
        {

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        }
    );

    if(response.ok){

        alert("Settings Updated");

    }

}

document
.querySelector(".save-btn")
.addEventListener("click",saveSettings);

/* ==========================================
        LOGOUT
========================================== */

const logout=document.querySelector(".logout-btn");

if(logout){

    logout.addEventListener("click",()=>{

        const confirmLogout=confirm("Do you really want to logout?");

        if(confirmLogout){

           localStorage.clear();

window.location.href="index.html";

        }

    });

}

/* ==========================================
        SUPPORT
========================================== */

const support=document.querySelectorAll(".support-item");

support.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transition=".3s";

        item.style.transform="translateX(8px)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="translateX(0)";

    });

});

/* ==========================================
        CARD ANIMATION
========================================== */

const cards=document.querySelectorAll(".card");

cards.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(20px)";

    setTimeout(()=>{

        card.style.transition=".4s";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*120);

});

async function loadSettings(){

    const studentId = localStorage.getItem("studentId");

    if(!studentId) return;

    const response = await fetch(
        `http://localhost:8080/students/${studentId}`
    );

    const student = await response.json();

    document.getElementById("studentId").value =
    student.studentId || "";

    document.getElementById("enrollmentNo").value =
    student.enrollmentNo || "";

    document.getElementById("email").value =
    student.email || "";

    document.getElementById("phone").value =
    student.phone || "";

}