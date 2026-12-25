package com.ascended.repository;


import com.ascended.entity.MentorActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;



@Repository
public interface MentorActivityRepository 
extends JpaRepository<MentorActivity, Long>{


    List<MentorActivity> findByMentorId(String mentorId);


}