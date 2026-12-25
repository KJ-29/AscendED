package com.ascended.service;

import com.ascended.entity.ResumeReview;
import com.ascended.entity.Student;
import com.ascended.repository.ResumeReviewRepository;
import com.ascended.repository.StudentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResumeReviewService {

        @Autowired
        private StudentRepository studentRepository;

        @Autowired
        private ResumeReviewRepository resumeReviewRepository;

        // Get resume reviews for mentor
        public List<ResumeReview> getReviewsByMentor(String mentorId) {

                return resumeReviewRepository.findByMentorId(mentorId);
        }

        // Submit mentor feedback
        public ResumeReview updateReview(ResumeReview review) {

                ResumeReview existingReview = resumeReviewRepository.findById(review.getId())
                                .orElseThrow(() -> new RuntimeException("Resume review not found"));

                existingReview.setFeedback(review.getFeedback());
                existingReview.setStatus("Reviewed");
                existingReview.setReviewedAt(
                                LocalDateTime.now().toString());

                return resumeReviewRepository.save(existingReview);
        }

        // Create review request
        public ResumeReview createReview(ResumeReview review) {

    ResumeReview existingReview =
            resumeReviewRepository.findByStudentId(
                    review.getStudentId()
            );

    // Review already exists
    if (existingReview != null) {

        existingReview.setStatus("Pending");
        existingReview.setFeedback(null);
        existingReview.setReviewedAt(null);

        return resumeReviewRepository.save(existingReview);
    }

    // First time request
    review.setStatus("Pending");

    return resumeReviewRepository.save(review);
}

        // Get reviews with student details
        public List<Object> getReviewsWithStudentDetails(String mentorId) {

                List<ResumeReview> reviews = resumeReviewRepository.findByMentorId(mentorId);

                return reviews.stream()
                                .map(review -> {

                                        Student student = studentRepository.findByStudentId(
                                                        review.getStudentId());

                                        if (student == null) {
                                                return null;
                                        }

                                        return new Object() {

                                                public final Integer id = review.getId();

                                                public final String studentId = review.getStudentId();

                                                public final String studentName = student.getFullName();

                                                public final String department = student.getDepartment();

                                                public final Integer year = student.getYear();

                                                public final Double cgpa = student.getCgpa();

                                                public final String resume = student.getResume();

                                                public final String status = review.getStatus();

                                                public final String feedback = review.getFeedback();

                                                public final String mentorId = review.getMentorId();

                                                public final String reviewedAt = review.getReviewedAt();
                                        };
                                })
                                .filter(item -> item != null)
                                .collect(Collectors.toList());
        }

        // Get student's resume review
        public ResumeReview getReviewByStudent(String studentId) {

                return resumeReviewRepository
                                .findByStudentId(studentId);
        }

        public ResumeReview requestReviewAgain(String studentId) {

                ResumeReview review = resumeReviewRepository.findByStudentId(studentId);

                if (review == null) {
                        throw new RuntimeException("Resume review not found");
                }

                review.setStatus("Pending");
                review.setFeedback(null);
                review.setReviewedAt(null);

                return resumeReviewRepository.save(review);
        }
}