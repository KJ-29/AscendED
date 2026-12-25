package com.ascended.controller;

import com.ascended.entity.ResumeReview;
import com.ascended.service.ResumeReviewService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/resume-review")
@CrossOrigin(origins = "*")
public class ResumeReviewController {

        @Autowired
        private ResumeReviewService resumeReviewService;

        // Mentor dashboard queue
        @GetMapping("/mentor/{mentorId}")
        public List<ResumeReview> getMentorReviews(
                        @PathVariable String mentorId) {

                return resumeReviewService
                                .getReviewsByMentor(mentorId);
        }

        // Student submit resume for review
        @PostMapping("/create")
        public ResumeReview createReview(
                        @RequestBody ResumeReview review) {

                return resumeReviewService
                                .createReview(review);
        }

        // Mentor feedback update
        @PutMapping("/update")
        public ResumeReview updateReview(
                        @RequestBody ResumeReview review) {

                return resumeReviewService
                                .updateReview(review);
        }

        // Mentor reviews with student details
        @GetMapping("/details/{mentorId}")
        public List<Object> getReviewDetails(
                        @PathVariable String mentorId) {

                return resumeReviewService
                                .getReviewsWithStudentDetails(mentorId);
        }

        // Pending review count
        @GetMapping("/mentor/count/{mentorId}")
        public long getPendingReviewCount(
                        @PathVariable String mentorId) {

                return resumeReviewService
                                .getReviewsByMentor(mentorId)
                                .stream()
                                .filter(r -> "Pending".equalsIgnoreCase(r.getStatus()))
                                .count();
        }

        // Student's review
        @GetMapping("/student/{studentId}")
        public ResumeReview getStudentReview(
                        @PathVariable String studentId) {

                return resumeReviewService
                                .getReviewByStudent(studentId);
        }

        @PutMapping("/request-again/{studentId}")
        public ResumeReview requestReviewAgain(
                        @PathVariable String studentId) {

                return resumeReviewService.requestReviewAgain(studentId);
        }
}