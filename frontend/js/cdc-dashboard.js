/* ==========================================
            ASCENDED CDC DASHBOARD
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

loadDashboard();

loadRecentOpportunities()

    animateStatistics();

    animateCards();

    initializeButtons();

    notificationCenter();

    dashboardGreeting();

});

function animateStatistics(){

    const stats=document.querySelectorAll(".stat-number");

    stats.forEach(stat=>{

        const target=parseInt(stat.innerText)||0;

        let current=0;

        stat.innerHTML="0";

        const timer=setInterval(()=>{

            current++;

            stat.innerHTML=current;

            if(current>=target){

                clearInterval(timer);

            }

        },15);

    });

}


function animateCards(){

    const cards=document.querySelectorAll(".card");

    cards.forEach((card,index)=>{

        card.style.opacity="0";

        card.style.transform="translateY(25px)";

        setTimeout(()=>{

            card.style.transition=".45s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },index*120);

    });

}


function initializeButtons(){

    const buttons=document.querySelectorAll("button");

    buttons.forEach(button=>{

        button.addEventListener("click",function(){

            const original=this.innerHTML;

            this.disabled=true;

            this.innerHTML="Loading...";

            setTimeout(()=>{

                this.disabled=false;

                this.innerHTML=original;

            },1000);

        });

    });

}

function notificationCenter(){

    const notify=document.querySelector(".notify");

    if(!notify) return;

    notify.addEventListener("click",()=>{

        alert(

`CDC Notifications

• 32 new student registrations

• 8 resumes awaiting approval

• Google internship posted

• 5 mentor assignments pending`

        );

    });

}

function dashboardGreeting(){

    const hour=new Date().getHours();

    let message="";

    if(hour<12){

        message="Good Morning CDC Team";

    }

    else if(hour<17){

        message="Good Afternoon CDC Team";

    }

    else{

        message="Good Evening CDC Team";

    }

    console.log(message);

}

const activities=document.querySelectorAll(".activity");

activities.forEach(activity=>{

    activity.addEventListener("mouseenter",()=>{

        activity.style.transition=".3s";

        activity.style.transform="translateX(8px)";

    });

    activity.addEventListener("mouseleave",()=>{

        activity.style.transform="translateX(0)";

    });

});


const quick=document.querySelectorAll(".quick-action");

quick.forEach(action=>{

    action.addEventListener("click",()=>{

        alert(action.innerText);

    });

});


async function loadDashboard(){

    try{

        const response = await fetch(
            "http://localhost:8080/analytics/dashboard"
        );

        const data = await response.json();

        document.getElementById("totalStudents").innerHTML =
        data.totalStudents;

        document.getElementById("totalMentors").innerHTML =
        data.totalMentors;

        document.getElementById("totalOpportunities").innerHTML =
        data.totalOpportunities;

    }

    catch(error){

        console.log(error);

    }

}

async function loadRecentOpportunities(){


  const response = await fetch(
        "http://localhost:8080/opportunities/recent"
    );

    const opportunities = await response.json();

    console.log(opportunities);
    const tbody =
    document.getElementById("recentOpportunityTable");

    tbody.innerHTML = "";

    opportunities.forEach(opportunity=>{

        tbody.innerHTML += `
<tr>

    <td>${opportunity.companyName}</td>

    <td>${opportunity.jobRole}</td>

    <td>CGPA ${opportunity.minimumCgpa}+</td>

    <td>
        <span class="${opportunity.status.toLowerCase()}">
            ${opportunity.status}
        </span>
    </td>

</tr>
`;

    });

}