package com.ascended.repository;

import com.ascended.entity.Opportunity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OpportunityRepository extends JpaRepository<Opportunity, Integer> {

    List<Opportunity> findByDepartment(String department);

    List<Opportunity> findByCompanyName(String companyName);

    List<Opportunity> findByStatus(String status);

    List<Opportunity> findByDepartmentAndYearAndMinimumCgpaLessThanEqual(
            String department,
            Integer year,
            Double minimumCgpa
    );

    long count();
}