package com.ascended.repository;

import com.ascended.entity.SavedOpportunity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SavedOpportunityRepository
        extends JpaRepository<SavedOpportunity, Integer> {

    List<SavedOpportunity> findByStudentId(String studentId);

    boolean existsByStudentIdAndOpportunityId(
            String studentId,
            Integer opportunityId
    );
}