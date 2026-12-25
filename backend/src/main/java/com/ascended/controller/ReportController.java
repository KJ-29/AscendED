package com.ascended.controller;

import com.ascended.dto.ReportDTO;
import com.ascended.entity.Report;
import com.ascended.service.ReportService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    @Autowired
    private ReportService reportService;


    // Get all reports
    @GetMapping("/all")
    public List<Report> getAllReports() {
        return reportService.getAllReports();
    }


    // Report summary
    @GetMapping("/summary")
    public ReportDTO getSummary() {
        return reportService.getSummary();
    }


    // Generate new report
    @PostMapping("/generate")
    public Report generateReport() {
        return reportService.generateReport();
    }


    // Download report
    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadReport(
            @PathVariable Integer id) {

        Report report = reportService.getReport(id);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        // Increase download count
        reportService.increaseDownloadCount(id);

        // Generate live report content
        String content = reportService.generateReportContent();

        byte[] file = content.getBytes(StandardCharsets.UTF_8);

        HttpHeaders headers = new HttpHeaders();

        headers.setContentType(MediaType.TEXT_PLAIN);

        headers.setContentDisposition(
                ContentDisposition
                        .attachment()
                        .filename("AscendED_Report_" + id + ".txt")
                        .build()
        );

        return new ResponseEntity<>(
                file,
                headers,
                HttpStatus.OK
        );
    }
}