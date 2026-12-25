package com.ascended.service;

import com.ascended.dto.AnalyticsDTO;
import com.ascended.entity.Application;
import com.ascended.entity.Mentor;
import com.ascended.entity.Opportunity;
import com.ascended.entity.Student;
import com.ascended.repository.MentorRepository;
import com.ascended.repository.OpportunityRepository;
import com.ascended.repository.StudentRepository;
import com.ascended.repository.ApplicationRepository;
import com.ascended.repository.SavedOpportunityRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import com.ascended.entity.Placement;
import com.ascended.repository.PlacementRepository;

@Service
public class AnalyticsService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private MentorRepository mentorRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private SavedOpportunityRepository savedOpportunityRepository;

    @Autowired
    private OpportunityRepository opportunityRepository;

    @Autowired
private PlacementRepository placementRepository;
    // ================= DASHBOARD ANALYTICS =================

    public AnalyticsDTO getDashboardAnalytics() {

        AnalyticsDTO analytics = new AnalyticsDTO();

        analytics.setTotalStudents(
                studentRepository.count()
        );

        analytics.setTotalApplications(
                applicationRepository.count()
        );

        analytics.setTotalSavedOpportunities(
                savedOpportunityRepository.count()
        );

        analytics.setTotalMentors(
                mentorRepository.count()
        );

        analytics.setTotalOpportunities(
                opportunityRepository.count()
        );

        analytics.setAssignedStudents(
                studentRepository.countByMentorIdIsNotNull()
        );

        analytics.setUnassignedStudents(
                studentRepository.countByMentorIdIsNull()
        );


        // ================= AVERAGE READINESS =================

        List<Student> students = studentRepository.findAll();

        int totalReadiness = 0;
        int studentsWithReadiness = 0;

        for (Student student : students) {

            if (student.getCareerReadiness() != null) {

                totalReadiness += student.getCareerReadiness();
                studentsWithReadiness++;
            }
        }

        if (studentsWithReadiness > 0) {

            analytics.setAverageReadiness(
                    totalReadiness / studentsWithReadiness
            );

        } else {

            analytics.setAverageReadiness(0);
        }

        return analytics;
    }


    // ================= DEPARTMENT-WISE STUDENTS =================

    public List<Map<String, Object>> getDepartmentWiseStudents() {

        List<Object[]> results =
                studentRepository.getDepartmentWiseStudents();

        List<Map<String, Object>> data =
                new ArrayList<>();

        for (Object[] row : results) {

            Map<String, Object> item =
                    new HashMap<>();

            item.put("department", row[0]);
            item.put("students", row[1]);

            data.add(item);
        }

        return data;
    }


    // ================= RESUME COMPLETION =================

    public List<Map<String, Object>> getResumeCompletionByDepartment() {

        List<Student> students =
                studentRepository.findAll();

        Map<String, Integer> total =
                new HashMap<>();

        Map<String, Integer> completed =
                new HashMap<>();


        // Count students and completed resumes
        for (Student student : students) {

            String department =
                    student.getDepartment();

            if (department == null ||
                department.trim().isEmpty()) {

                continue;
            }


            // Total students in department
            total.put(
                    department,
                    total.getOrDefault(department, 0) + 1
            );


            // Students having resume
            if (student.getResume() != null &&
                !student.getResume().trim().isEmpty()) {

                completed.put(
                        department,
                        completed.getOrDefault(department, 0) + 1
                );
            }
        }


        // Prepare response
        List<Map<String, Object>> data =
                new ArrayList<>();


        for (String department : total.keySet()) {

            int totalStudents =
                    total.get(department);

            int completedStudents =
                    completed.getOrDefault(
                            department,
                            0
                    );

            int pendingStudents =
                    totalStudents - completedStudents;


            int completedPercentage = 0;
            int pendingPercentage = 0;


            if (totalStudents > 0) {

                completedPercentage =
                        (completedStudents * 100)
                        / totalStudents;

                pendingPercentage =
                        (pendingStudents * 100)
                        / totalStudents;
            }


            Map<String, Object> item =
                    new HashMap<>();

            item.put(
                    "department",
                    department
            );

            item.put(
                    "completed",
                    completedPercentage
            );

            item.put(
                    "pending",
                    pendingPercentage
            );


            data.add(item);
        }

        return data;
    }

    // ================= MENTOR WORKLOAD =================

public List<Map<String, Object>> getMentorWorkload() {

    List<Mentor> mentors =
            mentorRepository.findAll();

    List<Student> students =
            studentRepository.findAll();

    List<Map<String, Object>> data =
            new ArrayList<>();

    for (Mentor mentor : mentors) {

        int studentCount = 0;

        for (Student student : students) {

            if (mentor.getMentorId() != null &&
                mentor.getMentorId().equals(student.getMentorId())) {

                studentCount++;
            }
        }

        Map<String, Object> item =
                new HashMap<>();

        item.put("mentor", mentor.getFullName());
        item.put("students", studentCount);

        data.add(item);
    }

    return data;
}

public List<Map<String, Object>> getTopRecruitingCompanies() {

    List<Application> applications = applicationRepository.findAll();
    List<Opportunity> opportunities = opportunityRepository.findAll();

    Map<Integer, String> opportunityCompanyMap = new HashMap<>();

    for (Opportunity opportunity : opportunities) {
        opportunityCompanyMap.put(
                opportunity.getId(),
                opportunity.getCompanyName()
        );
    }

    Map<String, Integer> companyApplications = new HashMap<>();

    for (Application application : applications) {

        String companyName =
                opportunityCompanyMap.get(application.getOpportunityId());

        if (companyName == null || companyName.trim().isEmpty()) {
            continue;
        }

        companyApplications.put(
                companyName,
                companyApplications.getOrDefault(companyName, 0) + 1
        );
    }

    List<Map<String, Object>> data = new ArrayList<>();

    for (Map.Entry<String, Integer> entry : companyApplications.entrySet()) {

        Map<String, Object> item = new HashMap<>();

        item.put("company", entry.getKey());
        item.put("applications", entry.getValue());

        data.add(item);
    }

    data.sort((a, b) ->
            Integer.compare(
                    (Integer) b.get("applications"),
                    (Integer) a.get("applications")
            )
    );

    return data;
}

public List<Map<String, Object>> getRecentInsights() {

    List<Map<String, Object>> insights = new ArrayList<>();

    long students = studentRepository.count();
    long opportunities = opportunityRepository.count();
    long applications = applicationRepository.count();

    long assigned = studentRepository.countByMentorIdIsNotNull();
    long unassigned = studentRepository.countByMentorIdIsNull();

    // Insight 1
    Map<String, Object> insight1 = new HashMap<>();
    insight1.put("title", "Student Participation");
    insight1.put(
            "message",
            students + " students are currently registered on the platform."
    );
    insights.add(insight1);

    // Insight 2
    Map<String, Object> insight2 = new HashMap<>();
    insight2.put("title", "Career Opportunities");
    insight2.put(
            "message",
            opportunities + " career opportunities are currently available."
    );
    insights.add(insight2);

    // Insight 3
    Map<String, Object> insight3 = new HashMap<>();
    insight3.put("title", "Application Activity");
    insight3.put(
            "message",
            applications + " applications have been submitted by students."
    );
    insights.add(insight3);

    // Insight 4
    Map<String, Object> insight4 = new HashMap<>();
    insight4.put("title", "Mentorship Coverage");
    insight4.put(
            "message",
            assigned + " students are assigned to mentors, while "
                    + unassigned + " students are currently unassigned."
    );
    insights.add(insight4);

    return insights;
}

public Map<String, Object> getPlacementAnalytics() {

    List<Placement> placements = placementRepository.findAll();

    long totalStudents = studentRepository.count();

    long placedStudents = placements.stream()
            .filter(p -> p.getStatus() != null
                    && p.getStatus().equalsIgnoreCase("Placed"))
            .map(Placement::getStudentId)
            .distinct()
            .count();

    double placementRate = 0;

    if (totalStudents > 0) {
        placementRate =
                (placedStudents * 100.0) / totalStudents;
    }

    double totalPackage = 0;
    double highestPackage = 0;
    int packageCount = 0;

    for (Placement placement : placements) {

        if (placement.getPackageLpa() != null) {

            double packageValue =
                    placement.getPackageLpa();

            totalPackage += packageValue;
            packageCount++;

            if (packageValue > highestPackage) {
                highestPackage = packageValue;
            }
        }
    }

    double averagePackage = 0;

    if (packageCount > 0) {
        averagePackage =
                totalPackage / packageCount;
    }

    long companiesVisited = placements.stream()
            .map(Placement::getCompanyName)
            .filter(company -> company != null
                    && !company.trim().isEmpty())
            .map(String::trim)
            .distinct()
            .count();

    Map<String, Object> data = new HashMap<>();

    data.put("placementRate",
            Math.round(placementRate * 100.0) / 100.0);

    data.put("averagePackage",
            Math.round(averagePackage * 100.0) / 100.0);

    data.put("highestPackage",
            Math.round(highestPackage * 100.0) / 100.0);

    data.put("companiesVisited",
            companiesVisited);

    return data;
}

public List<Map<String, Object>> getPlacementTrend() {

    List<Placement> placements = placementRepository.findAll();

    Map<String, Integer> monthlyPlacements = new HashMap<>();

    for (Placement placement : placements) {

        if (placement.getPlacementDate() == null
                || placement.getPlacementDate().trim().isEmpty()) {
            continue;
        }

        if (placement.getStatus() == null
                || !placement.getStatus().equalsIgnoreCase("Placed")) {
            continue;
        }

        String date = placement.getPlacementDate();

        // Expected format: YYYY-MM-DD
        if (date.length() >= 7) {

            String month = date.substring(0, 7);

            monthlyPlacements.put(
                    month,
                    monthlyPlacements.getOrDefault(month, 0) + 1
            );
        }
    }

    List<Map<String, Object>> data = new ArrayList<>();

    for (Map.Entry<String, Integer> entry
            : monthlyPlacements.entrySet()) {

        Map<String, Object> item = new HashMap<>();

        item.put("month", entry.getKey());
        item.put("placements", entry.getValue());

        data.add(item);
    }

    data.sort((a, b) ->
            ((String) a.get("month"))
                    .compareTo((String) b.get("month"))
    );

    return data;
}
}