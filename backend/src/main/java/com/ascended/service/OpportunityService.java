package com.ascended.service;

import com.ascended.entity.Opportunity;
import com.ascended.repository.OpportunityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ascended.entity.Student;
import java.util.stream.Collectors;
import com.ascended.repository.StudentRepository;

import java.util.List;
import java.util.Collections;

@Service
public class OpportunityService {

    @Autowired
    private OpportunityRepository opportunityRepository;
    @Autowired
    private StudentRepository studentRepository;

    // Create Opportunity
    public Opportunity createOpportunity(Opportunity opportunity){

        opportunity.setStatus("Live");

        return opportunityRepository.save(opportunity);

    }

    // Get All Opportunities
    public List<Opportunity> getAllOpportunities(){

        return opportunityRepository.findAll();

    }

    // Delete Opportunity
    public void deleteOpportunity(Integer id){

        opportunityRepository.deleteById(id);

    }

    public List<Opportunity> getEligibleOpportunities(String studentId){

    Student student =
            studentRepository.findByStudentId(studentId);


    if(student == null){
        throw new RuntimeException("Student not found");
    }


    return opportunityRepository
            .findByDepartmentAndYearAndMinimumCgpaLessThanEqual(
                    student.getDepartment(),
                    student.getYear(),
                    student.getCgpa()
            );

}

    public List<Opportunity> getEligibleOpportunities(String department,
                                                      Integer year,
                                                      Double cgpa){

        return opportunityRepository
                .findByDepartmentAndYearAndMinimumCgpaLessThanEqual(
                        department,
                        year,
                        cgpa
                );

    }

    public List<Opportunity> getRecentOpportunities(){

    List<Opportunity> list = opportunityRepository.findAll();

    Collections.reverse(list);

    return list.stream().limit(4).toList();

}

public Opportunity updateOpportunity(Opportunity opportunity){

    Opportunity existing =
            opportunityRepository
            .findById(opportunity.getId())
            .orElse(null);

    if(existing == null){

        return null;

    }

    existing.setCompanyName(opportunity.getCompanyName());
    existing.setJobRole(opportunity.getJobRole());
    existing.setDepartment(opportunity.getDepartment());
    existing.setYear(opportunity.getYear());
    existing.setMinimumCgpa(opportunity.getMinimumCgpa());
    existing.setLocation(opportunity.getLocation());
    existing.setDescription(opportunity.getDescription());
    existing.setDeadline(opportunity.getDeadline());
    existing.setOpportunityType(opportunity.getOpportunityType());
    existing.setStatus(opportunity.getStatus());

    return opportunityRepository.save(existing);

}

public Opportunity getOpportunityById(Integer id){

    return opportunityRepository
            .findById(id)
            .orElse(null);

}

}