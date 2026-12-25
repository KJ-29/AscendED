package com.ascended.service;

import com.ascended.entity.SavedOpportunity;
import com.ascended.entity.Opportunity;
import com.ascended.repository.SavedOpportunityRepository;
import com.ascended.repository.OpportunityRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavedOpportunityService {

    @Autowired
    private SavedOpportunityRepository savedOpportunityRepository;

    @Autowired
    private OpportunityRepository opportunityRepository;


    // Save opportunity
    public SavedOpportunity save(SavedOpportunity savedOpportunity) {

        boolean exists =
                savedOpportunityRepository
                        .existsByStudentIdAndOpportunityId(
                                savedOpportunity.getStudentId(),
                                savedOpportunity.getOpportunityId()
                        );

        if (exists) {

            return savedOpportunityRepository
                    .findByStudentId(savedOpportunity.getStudentId())
                    .stream()
                    .filter(saved ->
                            saved.getOpportunityId()
                                    .equals(savedOpportunity.getOpportunityId())
                    )
                    .findFirst()
                    .orElse(null);
        }

        return savedOpportunityRepository.save(savedOpportunity);
    }


    // Get saved opportunities
    public List<SavedOpportunity> getSavedOpportunities(
            String studentId) {

        return savedOpportunityRepository
                .findByStudentId(studentId);
    }


    // Check saved status
    public boolean checkSaved(
            String studentId,
            Integer opportunityId) {

        List<SavedOpportunity> savedList =
                savedOpportunityRepository
                        .findByStudentId(studentId);

        for (SavedOpportunity saved : savedList) {

            if (saved.getOpportunityId()
                    .equals(opportunityId)) {

                return true;
            }
        }

        return false;
    }


    // Get opportunity details
    public Opportunity getOpportunityDetails(
            Integer opportunityId) {

        Optional<Opportunity> opportunity =
                opportunityRepository.findById(opportunityId);

        return opportunity.orElse(null);
    }
}