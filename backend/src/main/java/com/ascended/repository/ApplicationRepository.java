package com.ascended.repository;

import com.ascended.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository
        extends JpaRepository<Application, Integer> {

    List<Application> findByStudentId(String studentId);

    List<Application> findByOpportunityId(Integer opportunityId);

    boolean existsByStudentIdAndOpportunityId(
        String studentId,
        Integer opportunityId
);


}