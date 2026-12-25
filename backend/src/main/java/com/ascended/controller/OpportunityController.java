package com.ascended.controller;

import com.ascended.entity.Opportunity;
import com.ascended.service.OpportunityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/opportunities")
@CrossOrigin(origins = "*")
public class OpportunityController {

    @Autowired
    private OpportunityService opportunityService;

    @PostMapping("/create")
    public Opportunity createOpportunity(@RequestBody Opportunity opportunity){

        return opportunityService.createOpportunity(opportunity);

    }

    @GetMapping
    public List<Opportunity> getAll(){

        return opportunityService.getAllOpportunities();

    }

    @GetMapping("/eligible/{studentId}")
    public List<Opportunity> getEligibleOpportunities(@PathVariable String studentId){

        return opportunityService.getEligibleOpportunities(studentId);

    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Integer id){

        opportunityService.deleteOpportunity(id);

        return "Opportunity Deleted Successfully";

    }

    @GetMapping("/recent")
public List<Opportunity> getRecentOpportunities(){
    return opportunityService.getRecentOpportunities();
}

    @GetMapping("/eligible")
    public List<Opportunity> getEligibleOpportunities(

            @RequestParam String department,

            @RequestParam Integer year,

            @RequestParam Double cgpa

    ){

        return opportunityService.getEligibleOpportunities(
                department,
                year,
                cgpa
        );

    }

    @PutMapping("/update")
public Opportunity updateOpportunity(
        @RequestBody Opportunity opportunity){

    return opportunityService
            .updateOpportunity(opportunity);

}

@GetMapping("/{id}")
public Opportunity getOpportunityById(@PathVariable Integer id){

    return opportunityService.getOpportunityById(id);

}

}