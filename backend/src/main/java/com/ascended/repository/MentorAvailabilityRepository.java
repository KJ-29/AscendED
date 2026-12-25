package com.ascended.repository;

import com.ascended.entity.MentorAvailability;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MentorAvailabilityRepository 
extends JpaRepository<MentorAvailability,Long>{

    MentorAvailability findByMentorId(String mentorId);

}