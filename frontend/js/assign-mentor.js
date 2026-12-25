/* ==========================================
        ASSIGN MENTOR
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    loadMentors();

    searchStudents();

    assignMentor();

    removeMentor();

    mentorAvailability();

    animateCards();

});

let selectedStudentId = null;

document.addEventListener("click", async(e)=>{

    if(e.target.classList.contains("assign-btn")){

        selectedStudentId = e.target.dataset.id;

        document.getElementById("selectedStudent").innerHTML =
        "Assign Mentor to : " + selectedStudentId;

        document.getElementById("mentorModal").style.display = "flex";

        await loadMentors();

    }

});


function searchStudents(){

    const search=document.querySelector('input[type="text"]');

    if(!search) return;

    const cards=document.querySelectorAll(".student-card");

    search.addEventListener("keyup",()=>{

        const value=search.value.toLowerCase();

        cards.forEach(card=>{

            const text=card.innerText.toLowerCase();

            card.style.display=text.includes(value)

            ? "block"

            : "none";

        });

    });

}


function assignMentor(){

    document
    .getElementById("confirmAssign")
    .addEventListener("click", async()=>{

        const studentId =
        selectedStudentId;

        const mentorId =
        document.getElementById("mentorSelect").value;

        if(!mentorId){

            alert("Select a mentor");

            return;

        }

        const response = await fetch(

            `http://localhost:8080/students/assign-mentor/${studentId}/${mentorId}`,

            {

                method:"PUT"

            }

        );

        if(response.ok){

            alert("Mentor Assigned");

            document.getElementById("mentorModal").style.display="none";

            loadStudents();

        }

        else{

            alert("Assignment Failed");

        }

    });

}


const reassign=document.querySelectorAll(".reassign-btn");

reassign.forEach(button=>{

    button.addEventListener("click",()=>{

        alert(

`Select another mentor

Student will be moved
to the selected mentor.`

        );

    });

});




function removeMentor(){

    const buttons=document.querySelectorAll(".remove-btn");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            const result=confirm(

                "Remove assigned mentor?"

            );

            if(result){

                alert(

                    "Mentor Removed."

                );

            }

        });

    });

}




function mentorAvailability(){

    const buttons=document.querySelectorAll(".availability-btn");

    buttons.forEach(button=>{

        button.addEventListener("click",function(){

            if(this.innerHTML==="Available"){

                this.innerHTML="Busy";

                this.style.background="#EF4444";

                this.style.color="#fff";

            }

            else{

                this.innerHTML="Available";

                this.style.background="#16A34A";

                this.style.color="#fff";

            }

        });

    });

}




const capacity=document.querySelectorAll(".capacity-btn");

capacity.forEach(button=>{

    button.addEventListener("click",()=>{

        alert(

`Mentor Capacity

Maximum : 25 Students

Assigned : 19 Students

Available Slots : 6`

        );

    });

});



const profile=document.querySelectorAll(".profile-btn");

profile.forEach(button=>{

    button.addEventListener("click",()=>{

        alert(

`Mentor Profile

Department

Experience

Assigned Students

Specialization`

        );

    });

});




function animateCards(){

    const cards=document.querySelectorAll(".student-card");

    cards.forEach((card,index)=>{

        card.style.opacity="0";

        card.style.transform="translateY(20px)";

        setTimeout(()=>{

            card.style.transition=".4s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },index*100);

    });

}




const cards=document.querySelectorAll(".student-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-4px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});

async function loadMentors(){

    const response = await fetch(
        "http://localhost:8080/mentor/all"
    );

    const mentors = await response.json();

    const select =
    document.getElementById("mentorSelect");

    select.innerHTML =
    `<option value="">Select Mentor</option>`;

    mentors.forEach(mentor=>{

        select.innerHTML += `

        <option value="${mentor.mentorId}">

            ${mentor.fullName}

        </option>

        `;

    });

}