package com.ascended.entity;


import jakarta.persistence.*;
import java.time.LocalDate;



@Entity
@Table(name="mentor_activity")
public class MentorActivity {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long activityId;


    private String mentorId;


    private String activity;


    private LocalDate activityDate;



    public Long getActivityId() {
        return activityId;
    }


    public void setActivityId(Long activityId) {
        this.activityId = activityId;
    }


    public String getMentorId() {
        return mentorId;
    }


    public void setMentorId(String mentorId) {
        this.mentorId = mentorId;
    }


    public String getActivity() {
        return activity;
    }


    public void setActivity(String activity) {
        this.activity = activity;
    }


    public LocalDate getActivityDate() {
        return activityDate;
    }


    public void setActivityDate(LocalDate activityDate) {
        this.activityDate = activityDate;
    }

}