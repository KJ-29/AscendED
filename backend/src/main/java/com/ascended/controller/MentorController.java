package com.ascended.controller;

import com.ascended.entity.Mentor;
import com.ascended.entity.Student;
import com.ascended.entity.MentorAvailability;
import com.ascended.entity.ResumeReview;
import com.ascended.entity.MentorActivity;

import com.ascended.service.MentorService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mentor")
@CrossOrigin(origins = "*")
public class MentorController {

    @Autowired
    private MentorService mentorService;


    // ================= LOGIN =================

    @PostMapping("/login")
    public ResponseEntity<Mentor> login(@RequestBody Mentor mentor) {

        Mentor loggedMentor = mentorService.login(
                mentor.getMentorId(),
                mentor.getPassword()
        );

        if (loggedMentor == null) {
            return ResponseEntity.status(401).build();
        }

        return ResponseEntity.ok(loggedMentor);
    }


    // ================= ALL MENTORS =================

    @GetMapping("/all")
    public List<Mentor> getAllMentors() {

        return mentorService.getAllMentors();
    }


    // ================= GET MENTOR =================

    @GetMapping("/{mentorId}")
    public Mentor getMentor(
            @PathVariable String mentorId) {

        return mentorService.getMentorById(mentorId);
    }


    // ================= ASSIGNED STUDENTS =================

    @GetMapping("/{mentorId}/students")
    public List<Student> getAssignedStudents(
            @PathVariable String mentorId) {

        return mentorService.getAssignedStudents(mentorId);
    }


    // ================= AVAILABILITY =================

    @GetMapping("/{mentorId}/availability")
    public MentorAvailability getAvailability(
            @PathVariable String mentorId) {

        return mentorService.getAvailability(mentorId);
    }


    // ================= MEETING COUNT =================

    @GetMapping("/{mentorId}/meetings/count")
    public long getMeetingCount(
            @PathVariable String mentorId) {

        return mentorService.getMeetingCount(mentorId);
    }


    // ================= REVIEW COUNT =================

    @GetMapping("/{mentorId}/reviews/count")
    public long getReviewCount(
            @PathVariable String mentorId) {

        return mentorService.getReviewCount(mentorId);
    }


    // ================= ACTIVITIES =================

    @GetMapping("/{mentorId}/activities")
    public List<MentorActivity> getActivities(
            @PathVariable String mentorId) {

        return mentorService.getActivities(mentorId);
    }


    // ================= UPDATE MENTOR =================

    @PutMapping("/{mentorId}")
    public Mentor updateMentor(
            @PathVariable String mentorId,
            @RequestBody Mentor mentor) {

        return mentorService.updateMentor(
                mentorId,
                mentor
        );
    }

}