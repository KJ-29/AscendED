package com.ascended.repository;

import com.ascended.entity.Mentor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MentorRepository
        extends JpaRepository<Mentor, String> {

    Mentor findByMentorIdAndPassword(
            String mentorId,
            String password
    );

    long count();

}