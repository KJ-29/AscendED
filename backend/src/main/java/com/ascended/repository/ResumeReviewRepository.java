package com.ascended.repository;


import com.ascended.entity.ResumeReview;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface ResumeReviewRepository 
extends JpaRepository<ResumeReview, Integer>{


    List<ResumeReview> findByMentorId(String mentorId);


    List<ResumeReview> findByMentorIdAndStatus(
            String mentorId,
            String status
    );


    ResumeReview findByStudentId(String studentId);


    ResumeReview findByStudentIdAndStatus(
            String studentId,
            String status
    );


    long countByMentorId(String mentorId);


}