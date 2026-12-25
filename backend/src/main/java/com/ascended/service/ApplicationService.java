package com.ascended.service;

import com.ascended.entity.Application;
import com.ascended.entity.Opportunity;
import com.ascended.repository.ApplicationRepository;
import com.ascended.repository.OpportunityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private OpportunityRepository opportunityRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    public Application apply(Application application) {

        boolean exists =
                applicationRepository.existsByStudentIdAndOpportunityId(
                        application.getStudentId(),
                        application.getOpportunityId()
                );

        if (exists) {
            return null;
        }

        application.setStatus("Applied");

        return applicationRepository.save(application);
    }

    public List<Application> getApplications(Integer opportunityId) {
        return applicationRepository.findByOpportunityId(opportunityId);
    }

    public boolean checkApplication(
            String studentId,
            Integer opportunityId) {

        List<Application> applications =
                applicationRepository.findByStudentId(studentId);

        for (Application app : applications) {

            if (app.getOpportunityId().equals(opportunityId)
                    && app.getStatus().equals("Applied")) {

                return true;
            }
        }

        return false;
    }

    public long getApplicationCount(String studentId) {

        return applicationRepository
                .findByStudentId(studentId)
                .size();
    }

    public List<Application> getStudentApplications(String studentId) {

        return applicationRepository
                .findByStudentId(studentId);
    }

    public Opportunity getOpportunityDetails(Integer opportunityId) {

        return opportunityRepository
                .findById(opportunityId)
                .orElse(null);
    }
}