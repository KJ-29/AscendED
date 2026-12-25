/* ==========================================
        ASCENDED CAREER READINESS SCORE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    calculateCareerReadiness();

});


function calculateCareerReadiness(){

    /* ==============================
       SAMPLE STUDENT DATA
       (Later fetched from backend)
    ============================== */

    const student={

        resumeUploaded:true,

        profileCompleted:90,

        projects:3,

        certifications:2,

        skills:8,

        cgpa:8.6,

        mentorRating:8.4,

        activity:90,

        careerPlanning:80,

        opportunityEligibility:85

    };


    let score=0;


    /* Resume */

    if(student.resumeUploaded){

        score+=20;

    }


    /* Profile */

    score+=student.profileCompleted*0.10;


    /* Projects */

    score+=Math.min(student.projects*5,15);


    /* Certifications */

    score+=Math.min(student.certifications*3,10);


    /* Skills */

    score+=Math.min(student.skills*2,15);


    /* CGPA */

    if(student.cgpa>=9){

        score+=10;

    }

    else if(student.cgpa>=8){

        score+=8;

    }

    else if(student.cgpa>=7){

        score+=6;

    }

    else{

        score+=4;

    }


    /* Mentor Feedback */

    score+=student.mentorRating;


    /* Activity */

    score+=student.activity*0.05;


    /* Career Planning */

    score+=student.careerPlanning*0.05;


    /* Opportunity */

    score+=student.opportunityEligibility*0.10;


    score=Math.round(score);

    updateDashboard(score);

}

/* ==========================================
        UPDATE DASHBOARD
========================================== */

function updateDashboard(score){

    const scoreElement=document.querySelector(".readiness-score");

    if(scoreElement){

        scoreElement.innerText=score+"%";

    }

    const badge=document.querySelector(".readiness-level");

    if(!badge) return;

    if(score>=90){

        badge.innerText="Excellent";

    }

    else if(score>=75){

        badge.innerText="Placement Ready";

    }

    else if(score>=60){

        badge.innerText="Good Progress";

    }

    else{

        badge.innerText="Needs Improvement";

    }

}

/* ==========================================
        IMPROVEMENT SUGGESTIONS
========================================== */

function getSuggestions(student){

    const tips=[];

    if(!student.resumeUploaded){

        tips.push("Upload your resume.");

    }

    if(student.projects<2){

        tips.push("Add more projects.");

    }

    if(student.certifications<2){

        tips.push("Complete certifications.");

    }

    if(student.skills<6){

        tips.push("Improve technical skills.");

    }

    if(student.cgpa<8){

        tips.push("Improve academic performance.");

    }

    return tips;

}


/* ==========================================
        SCORE COLOR
========================================== */

function scoreColor(score){

    if(score>=90){

        return "#16A34A";

    }

    if(score>=75){

        return "#2563EB";

    }

    if(score>=60){

        return "#F59E0B";

    }

    return "#DC2626";

}