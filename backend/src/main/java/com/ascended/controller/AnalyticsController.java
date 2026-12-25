package com.ascended.controller;

import java.util.List;
import java.util.Map;

import com.ascended.dto.AnalyticsDTO;
import com.ascended.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public AnalyticsDTO getDashboardAnalytics() {

        return analyticsService.getDashboardAnalytics();

    }

    @GetMapping("/departments")
public List<Map<String, Object>> getDepartmentWiseStudents() {

    return analyticsService.getDepartmentWiseStudents();

}

@GetMapping("/resume-completion")
public List<Map<String, Object>> getResumeCompletion() {
    return analyticsService.getResumeCompletionByDepartment();
}
@GetMapping("/mentor-workload")
public List<Map<String, Object>> getMentorWorkload() {
    return analyticsService.getMentorWorkload();
}
@GetMapping("/top-companies")
public List<Map<String, Object>> getTopRecruitingCompanies() {
    return analyticsService.getTopRecruitingCompanies();
}

@GetMapping("/insights")
public List<Map<String, Object>> getRecentInsights() {
    return analyticsService.getRecentInsights();
}

@GetMapping("/placement")
public Map<String, Object> getPlacementAnalytics() {
    return analyticsService.getPlacementAnalytics();
}

@GetMapping("/placement-trend")
public List<Map<String, Object>> getPlacementTrend() {
    return analyticsService.getPlacementTrend();
}
}