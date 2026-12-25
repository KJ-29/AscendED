/* ==========================================
            ASCENDED PROFILE
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

  loadProfile();

  updateProfile();

    profileValidation();

    enableSaveButton();

    profileCompletion();

});


/* ==========================================
        PROFILE COMPLETION
========================================== */

function profileCompletion(){

    const inputs=document.querySelectorAll("input, textarea");

    let filled=0;

    inputs.forEach(input=>{

        if(input.value.trim()!==""){

            filled++;

        }

    });

    const percentage=Math.round((filled/inputs.length)*100);

    console.log("Profile Completion :",percentage+"%");

}


/* ==========================================
        ENABLE SAVE
========================================== */

function enableSaveButton(){

    const button=document.querySelector(".save-btn");

    if(!button) return;

    const fields=document.querySelectorAll("input,textarea");

    fields.forEach(field=>{

        field.addEventListener("input",()=>{

            button.disabled=false;

        });

    });

}

/* ==========================================
        SAVE PROFILE
========================================== */

const save=document.querySelector(".save-btn");

if(save){

    save.addEventListener("click",()=>{

        save.innerHTML="Saving...";

        save.disabled=true;

        setTimeout(()=>{

            save.innerHTML="Saved ✓";

        },1200);

        setTimeout(()=>{

            save.innerHTML="Save Changes";

            save.disabled=false;

        },2500);

    });

}

/* ==========================================
        EMAIL VALIDATION
========================================== */

function profileValidation(){

    const email=document.querySelector('input[type="email"]');

    if(!email) return;

    email.addEventListener("blur",()=>{

        const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email.value==="") return;

        if(!regex.test(email.value)){

            alert("Enter a valid email.");

            email.focus();

        }

    });

}

/* ==========================================
        PHONE VALIDATION
========================================== */

const phone=document.getElementById("phone")

if(phone){

    phone.addEventListener("input",()=>{

        phone.value=phone.value.replace(/[^0-9]/g,"");

        if(phone.value.length>10){

            phone.value=phone.value.slice(0,10);

        }

    });

}

/* ==========================================
        UNSAVED CHANGES
========================================== */

let changed=false;

document.querySelectorAll("input,textarea").forEach(field=>{

    field.addEventListener("input",()=>{

        changed=true;

    });

});

window.addEventListener("beforeunload",(e)=>{

    if(changed){

        e.preventDefault();

        e.returnValue="";

    }

});

/* ==========================================
        INPUT ANIMATION
========================================== */

document.querySelectorAll("input,textarea").forEach(field=>{

    field.addEventListener("focus",()=>{

        field.style.transition=".3s";

        field.style.transform="scale(1.01)";

    });

    field.addEventListener("blur",()=>{

        field.style.transform="scale(1)";

    });

});




// LOAD STUDENT DATA

async function loadProfile(){

    const studentId = localStorage.getItem("studentId");

console.log(studentId);

const response = await fetch(
    `http://localhost:8080/students/${studentId}`
);

const student = await response.json();

console.log(student);

    document.getElementById("profileName").innerHTML =
    student.fullName;

document.getElementById("profileStudentId").innerHTML =
    "Student ID : " + student.studentId;


    document.getElementById("fullName").value =
        student.fullName || "";


    document.getElementById("email").value =
        student.email || "";


    document.getElementById("phone").value =
        student.phone || "";


    document.getElementById("department").value =
        student.department || "";


    document.getElementById("cgpa").value =
        student.cgpa || "";


    document.getElementById("enrollmentNo").value =
        student.enrollmentNo || "";


}

// UPDATE PROFILE

function updateProfile(){

    const button =
    document.querySelector(".save-btn");


    button.addEventListener("click",async()=>{


        const studentId =
        localStorage.getItem("studentId");


        const data={

            studentId:studentId,

            fullName:
            document.getElementById("fullName").value,


            email:
            document.getElementById("email").value,


            phone:
            document.getElementById("phone").value,


            department:
            document.getElementById("department").value,


            cgpa:
            document.getElementById("cgpa").value

        };



        const response = await fetch(
            "http://localhost:8080/students/update",
            {

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(data)

            }
        );


        const result = await response.json();


        console.log(result);


        alert("Profile Updated Successfully");


    });

}

const saveBtn = document.querySelector(".save-btn");


// saveBtn.addEventListener("click", async()=>{


//     const studentId = localStorage.getItem("studentId");


//     const inputs = document.querySelectorAll(".field input");


//     const student = {

//     studentId,

//     fullName: document.getElementById("fullName").value,

//     email: document.getElementById("email").value,

//     phone: document.getElementById("phone").value,

//     enrollmentNo: document.getElementById("enrollmentNo").value,

//     department: document.getElementById("department").value,

//     cgpa: document.getElementById("cgpa").value

// };



//     try{


//         const response = await fetch(
//             "http://localhost:8080/students/update",
//             {

//                 method:"PUT",

//                 headers:{
//                     "Content-Type":"application/json"
//                 },

//                 body:JSON.stringify(student)

//             }
//         );



//         if(response.ok){

//             alert("Profile Updated Successfully");

//         }

//         else{

//             alert("Update Failed");

//         }


//     }


//     catch(error){

//         console.log(error);

//     }
