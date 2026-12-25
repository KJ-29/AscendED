package com.ascended.entity;


import jakarta.persistence.*;
import java.time.LocalDate;



@Entity
@Table(name="meeting")
public class Meeting {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long meetingId;


    private String mentorId;


    private String studentId;


    private LocalDate meetingDate;


    private String status;



    public Long getMeetingId() {
        return meetingId;
    }


    public void setMeetingId(Long meetingId) {
        this.meetingId = meetingId;
    }


    public String getMentorId() {
        return mentorId;
    }


    public void setMentorId(String mentorId) {
        this.mentorId = mentorId;
    }


    public String getStudentId() {
        return studentId;
    }


    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }


    public LocalDate getMeetingDate() {
        return meetingDate;
    }


    public void setMeetingDate(LocalDate meetingDate) {
        this.meetingDate = meetingDate;
    }


    public String getStatus() {
        return status;
    }


    public void setStatus(String status) {
        this.status = status;
    }

}