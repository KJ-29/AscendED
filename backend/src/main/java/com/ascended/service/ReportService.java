package com.ascended.service;

import com.ascended.dto.AnalyticsDTO;
import com.ascended.dto.ReportDTO;
import com.ascended.entity.Report;
import com.ascended.repository.MentorRepository;
import com.ascended.repository.OpportunityRepository;
import com.ascended.repository.ReportRepository;
import com.ascended.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReportService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private MentorRepository mentorRepository;

    @Autowired
    private OpportunityRepository opportunityRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private AnalyticsService analyticsService;


    // Existing summary
    public ReportDTO getSummary() {

        ReportDTO dto = new ReportDTO();

        dto.setTotalStudents(studentRepository.count());
        dto.setTotalMentors(mentorRepository.count());
        dto.setTotalOpportunities(opportunityRepository.count());

        List<com.ascended.entity.Student> students =
                studentRepository.findAll();

        int totalReadiness = 0;
        int studentsWithReadiness = 0;

        for (com.ascended.entity.Student student : students) {

            if (student.getCareerReadiness() != null) {

                totalReadiness += student.getCareerReadiness();
                studentsWithReadiness++;
            }
        }

        if (studentsWithReadiness > 0) {

            dto.setAverageReadiness(
                    totalReadiness / studentsWithReadiness
            );

        } else {

            dto.setAverageReadiness(0);
        }

        return dto;
    }


    // Get all generated reports
    public List<Report> getAllReports() {

        return reportRepository.findAll();
    }


    // Generate new report
    public Report generateReport() {

        Report report = new Report();

        report.setReportName("Career Development Report");
        report.setCategory("Analytics");
        report.setGeneratedOn(LocalDate.now().toString());
        report.setFormat("TXT");
        report.setStatus("Ready");
        report.setDownloadCount(0);

        return reportRepository.save(report);
    }


    // Get report by ID
    public Report getReport(Integer id) {

        return reportRepository.findById(id).orElse(null);
    }


    // Increase download count
    public void increaseDownloadCount(Integer id) {

        Report report = getReport(id);

        if (report != null) {

            Integer count = report.getDownloadCount();

            if (count == null) {
                count = 0;
            }

            report.setDownloadCount(count + 1);

            reportRepository.save(report);
        }
    }


    // Generate live report content
    public String generateReportContent() {

        AnalyticsDTO analytics =
                analyticsService.getDashboardAnalytics();

        StringBuilder report = new StringBuilder();

        report.append("ASCENDED CAREER DEVELOPMENT REPORT\n");
        report.append("====================================\n\n");

        report.append("Generated On: ")
                .append(LocalDate.now())
                .append("\n\n");


        report.append("PLATFORM SUMMARY\n");
        report.append("-----------------\n");

        report.append("Total Students: ")
                .append(analytics.getTotalStudents())
                .append("\n");

        report.append("Total Mentors: ")
                .append(analytics.getTotalMentors())
                .append("\n");

        report.append("Total Opportunities: ")
                .append(analytics.getTotalOpportunities())
                .append("\n");

        report.append("Total Applications: ")
                .append(analytics.getTotalApplications())
                .append("\n");

        report.append("Total Saved Opportunities: ")
                .append(analytics.getTotalSavedOpportunities())
                .append("\n");

        report.append("Average Career Readiness: ")
                .append(analytics.getAverageReadiness())
                .append("%\n");

        report.append("Assigned Students: ")
                .append(analytics.getAssignedStudents())
                .append("\n");

        report.append("Unassigned Students: ")
                .append(analytics.getUnassignedStudents())
                .append("\n");


        report.append("\n");
        report.append("REPORT STATUS\n");
        report.append("-------------\n");

        report.append("Report generated successfully using live AscendED data.\n");

        return report.toString();
    }
}