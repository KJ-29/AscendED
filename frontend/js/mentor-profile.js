document.addEventListener("DOMContentLoaded",()=>{


    const mentorId = localStorage.getItem("mentorId") || "MTR001";


    fetch(`http://localhost:8080/mentor/${mentorId}`)

    .then(response=>response.json())

    .then(data=>{


        document.getElementById("mentorName").innerText =
        data.fullName;


        document.getElementById("mentorDesignation").innerText =
        data.designation;


        document.getElementById("mentorDepartment").innerText =
        data.department;


        document.getElementById("mentorId").innerText =
        data.mentorId;


        document.getElementById("mentorEmail").innerText =
        data.email;


        document.getElementById("mentorPhone").innerText =
        data.phone;


    })

    .catch(error=>{
        console.log(error);
    })


});

fetch(`http://localhost:8080/mentor/${mentorId}/students`)

.then(res=>res.json())

.then(students=>{

    document.getElementById("assignedStudents")
    .innerText = students.length + " Students";

});

// Availability

fetch(`http://localhost:8080/mentor/${mentorId}/availability`)

.then(res=>res.json())

.then(data=>{

document.getElementById("workingDays").innerText =
data.workingDays;


document.getElementById("officeHours").innerText =
data.officeHours;

});



// Assigned Students

fetch(`http://localhost:8080/mentor/${mentorId}/students`)

.then(res=>res.json())

.then(data=>{

document.getElementById("assignedStudents").innerText =
data.length + " Students";


});



// Meetings

fetch(`http://localhost:8080/mentor/${mentorId}/meetings/count`)

.then(res=>res.json())

.then(data=>{

document.getElementById("meetingCount").innerText=data;

document.getElementById("totalMeetings").innerText=data;

});



// Resume Reviews

fetch(`http://localhost:8080/mentor/${mentorId}/reviews/count`)

.then(res=>res.json())

.then(data=>{

document.getElementById("reviewCount").innerText=data;

});



// Activities

fetch(`http://localhost:8080/mentor/${mentorId}/activities`)

.then(res=>res.json())

.then(data=>{


let list=document.getElementById("activityList");


data.forEach(activity=>{


list.innerHTML += `

<div class="activity-item">

<h4>${activity.activity}</h4>

<span>${activity.activityDate}</span>

</div>

`;


});


});