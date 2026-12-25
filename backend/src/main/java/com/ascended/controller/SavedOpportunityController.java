package com.ascended.controller;

import com.ascended.entity.Opportunity;
import com.ascended.entity.SavedOpportunity;
import com.ascended.service.SavedOpportunityService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/saved")
@CrossOrigin(origins = "*")
public class SavedOpportunityController {

    @Autowired
    private SavedOpportunityService savedOpportunityService;


    // Save Opportunity
    @PostMapping("/save")
    public SavedOpportunity saveOpportunity(
            @RequestBody SavedOpportunity savedOpportunity) {

        return savedOpportunityService
                .save(savedOpportunity);
    }


    // Get all saved opportunities of student
    @GetMapping("/{studentId}")
    public List<SavedOpportunity> getSavedOpportunities(
            @PathVariable String studentId) {

        return savedOpportunityService
                .getSavedOpportunities(studentId);
    }


    // Check whether opportunity is saved
    @GetMapping("/check/{studentId}/{opportunityId}")
    public boolean checkSaved(
            @PathVariable String studentId,
            @PathVariable Integer opportunityId) {

        return savedOpportunityService
                .checkSaved(studentId, opportunityId);
    }


    // Get opportunity details
    @GetMapping("/details/{opportunityId}")
    public Opportunity getOpportunityDetails(
            @PathVariable Integer opportunityId) {

        return savedOpportunityService
                .getOpportunityDetails(opportunityId);
    }


    // Count saved opportunities
    @GetMapping("/count/{studentId}")
    public long getSavedCount(
            @PathVariable String studentId) {

        return savedOpportunityService
                .getSavedOpportunities(studentId)
                .size();
    }
}