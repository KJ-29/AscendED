package com.ascended.service;

import com.ascended.entity.Mentor;
import com.ascended.entity.Student;
import com.ascended.entity.MentorAvailability;
import com.ascended.entity.Meeting;
import com.ascended.entity.ResumeReview;
import com.ascended.entity.MentorActivity;

import com.ascended.repository.MentorAvailabilityRepository;
import com.ascended.repository.MentorRepository;
import com.ascended.repository.ResumeReviewRepository;
import com.ascended.repository.StudentRepository;
import com.ascended.repository.MeetingRepository;
import com.ascended.repository.MentorActivityRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;



@Service
public class MentorService {

    @Autowired
    private MeetingRepository meetingRepository;

    @Autowired
    private ResumeReviewRepository resumeReviewRepository;

    @Autowired
    private MentorActivityRepository mentorActivityRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private MentorRepository mentorRepository;

    @Autowired
    private MentorAvailabilityRepository mentorAvailabilityRepository;


    // ================= LOGIN =================

    public Mentor login(String mentorId, String password) {

        return mentorRepository.findByMentorIdAndPassword(
                mentorId,
                password
        );
    }


    // ================= GET MENTOR =================

    public Mentor getMentor(String mentorId) {

        return mentorRepository
                .findById(mentorId)
                .orElse(null);
    }


    // ================= GET ALL MENTORS =================

    public List<Mentor> getAllMentors() {

        return mentorRepository.findAll();
    }


    // ================= GET ASSIGNED STUDENTS =================

    public List<Student> getAssignedStudents(String mentorId) {

        return studentRepository.findByMentorId(mentorId);
    }


    // ================= AVAILABILITY =================

    public MentorAvailability getAvailability(String mentorId) {

        return mentorAvailabilityRepository
                .findByMentorId(mentorId);
    }


    // ================= MEETING COUNT =================

    public long getMeetingCount(String mentorId) {

        return meetingRepository.countByMentorId(mentorId);
    }


    // ================= RESUME REVIEW COUNT =================

    public long getReviewCount(String mentorId) {

        return resumeReviewRepository.countByMentorId(mentorId);
    }


    // ================= MENTOR ACTIVITIES =================

    public List<MentorActivity> getActivities(String mentorId) {

        return mentorActivityRepository
                .findByMentorId(mentorId);
    }


    // ================= GET MENTOR BY ID =================

    public Mentor getMentorById(String mentorId) {

        return mentorRepository
                .findById(mentorId)
                .orElse(null);
    }


    // ================= UPDATE MENTOR =================

    public Mentor updateMentor(
            String mentorId,
            Mentor updatedMentor) {

        Mentor mentor = mentorRepository
                .findById(mentorId)
                .orElse(null);

        if (mentor == null) {
            return null;
        }

        mentor.setFullName(updatedMentor.getFullName());
        mentor.setEmail(updatedMentor.getEmail());
        mentor.setDepartment(updatedMentor.getDepartment());
        mentor.setDesignation(updatedMentor.getDesignation());

        return mentorRepository.save(mentor);
    }

    public List<ResumeReview> getPendingReviews(String mentorId) {

    return resumeReviewRepository
            .findByMentorIdAndStatusIgnoreCase(
                    mentorId,
                    "Pending"
            );
}


public long getMeetingsToday(String mentorId) {

    return meetingRepository
            .countByMentorIdAndMeetingDate(
                    mentorId,
                    LocalDate.now()
            );
}

}