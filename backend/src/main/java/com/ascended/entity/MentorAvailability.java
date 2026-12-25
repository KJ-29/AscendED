package com.ascended.entity;

import jakarta.persistence.*;

@Entity
@Table(name="mentor_availability")
public class MentorAvailability {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String mentorId;

    private String workingDays;

    private String officeHours;


    public Long getId() {
        return id;
    }

    public String getMentorId() {
        return mentorId;
    }

    public String getWorkingDays() {
        return workingDays;
    }

    public String getOfficeHours() {
        return officeHours;
    }


    public void setId(Long id) {
        this.id=id;
    }

    public void setMentorId(String mentorId) {
        this.mentorId=mentorId;
    }

    public void setWorkingDays(String workingDays) {
        this.workingDays=workingDays;
    }

    public void setOfficeHours(String officeHours) {
        this.officeHours=officeHours;
    }

}