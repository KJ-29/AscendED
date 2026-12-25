package com.ascended.controller;

import com.ascended.entity.Application;
import com.ascended.entity.Opportunity;
import com.ascended.service.ApplicationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/apply")
    public Application apply(@RequestBody Application application) {
        return applicationService.apply(application);
    }

    @GetMapping("/{opportunityId}")
    public List<Application> getApplicants(
            @PathVariable Integer opportunityId) {

        return applicationService.getApplications(opportunityId);
    }

    @GetMapping("/check/{studentId}/{opportunityId}")
    public boolean checkApplication(
            @PathVariable String studentId,
            @PathVariable Integer opportunityId) {

        return applicationService
                .checkApplication(studentId, opportunityId);
    }

    @GetMapping("/count/{studentId}")
    public long getApplicationCount(
            @PathVariable String studentId) {

        return applicationService
                .getApplicationCount(studentId);
    }

    @GetMapping("/student/{studentId}")
    public List<Application> getStudentApplications(
            @PathVariable String studentId) {

        return applicationService
                .getStudentApplications(studentId);
    }

    @GetMapping("/details/{opportunityId}")
    public Opportunity getOpportunityDetails(
            @PathVariable Integer opportunityId) {

        return applicationService
                .getOpportunityDetails(opportunityId);
    }
}