/* ==========================================
        ASCENDED MENTOR SETTINGS
========================================== */
document.addEventListener("DOMContentLoaded",async()=>{

    await loadMentor();

    validateEmail();

    validatePassword();

    saveSettings();

    toggleSettings();

    animateCards();

});

const mentorId =
localStorage.getItem("mentorId");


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

            alert("Please enter a valid email.");

            email.focus();

        }

    });

}


/* ==========================================
        PASSWORD
========================================== */

function validatePassword(){

    const button=document.querySelector(".primary-btn");

    const passwords=document.querySelectorAll('input[type="password"]');

    if(!button || passwords.length<3) return;

    button.addEventListener("click",(e)=>{

        e.preventDefault();

        const current=passwords[0].value.trim();

        const newPass=passwords[1].value.trim();

        const confirm=passwords[2].value.trim();

        if(current===""){

            alert("Current password required.");

            return;

        }

        if(newPass.length<8){

            alert("Password must be at least 8 characters.");

            return;

        }

        if(newPass!==confirm){

            alert("Passwords do not match.");

            return;

        }

        button.disabled=true;

        button.innerHTML="Updating...";

        setTimeout(()=>{

            button.innerHTML="Updated ✓";

        },1200);

        setTimeout(()=>{

            button.disabled=false;

            button.innerHTML="Update Password";

            passwords.forEach(field=>field.value="");

        },2200);

    });

}



/* ==========================================
        TOGGLES
========================================== */

function toggleSettings(){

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

    const button =
    document.getElementById("saveBtn");

    button.addEventListener("click",async()=>{

        const data={

            mentorId:mentorId,

            fullName:
            document.getElementById("fullName").value,

            email:
            document.getElementById("email").value,

            phone:
            document.getElementById("phone").value,

            department:
            document.getElementById("department").value

        };

        const response =
        await fetch(
"http://localhost:8080/mentors/update",
{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

});

        if(response.ok){

            alert("Profile Updated");

            loadMentor();

        }

    });

}



/* ==========================================
        LOGOUT
========================================== */

function logoutConfirmation(){

    const logout=document.querySelector(".logout-btn");

    if(!logout) return;

    logout.addEventListener("click",()=>{

        const confirmLogout=confirm("Do you want to logout?");

        if(confirmLogout){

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

function animateCards(){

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

}

async function loadMentor(){

    const response =
    await fetch(
`http://localhost:8080/mentors/${mentorId}`
    );

    const mentor =
    await response.json();

    document.getElementById("fullName").value =
    mentor.fullName;

    document.getElementById("email").value =
    mentor.email;

    document.getElementById("phone").value =
    mentor.phone;

    document.getElementById("department").value =
    mentor.department;

}