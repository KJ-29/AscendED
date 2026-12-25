package com.ascended.repository;


import com.ascended.entity.Meeting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface MeetingRepository 
extends JpaRepository<Meeting, Long>{


    long countByMentorId(String mentorId);


}