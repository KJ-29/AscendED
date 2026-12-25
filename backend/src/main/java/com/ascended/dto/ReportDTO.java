package com.ascended.dto;

public class ReportDTO {

    private long totalStudents;
    private long totalMentors;
    private long totalOpportunities;
    private int averageReadiness;

    public ReportDTO() {
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalMentors() {
        return totalMentors;
    }

    public void setTotalMentors(long totalMentors) {
        this.totalMentors = totalMentors;
    }

    public long getTotalOpportunities() {
        return totalOpportunities;
    }

    public void setTotalOpportunities(long totalOpportunities) {
        this.totalOpportunities = totalOpportunities;
    }

    public int getAverageReadiness() {
        return averageReadiness;
    }

    public void setAverageReadiness(int averageReadiness) {
        this.averageReadiness = averageReadiness;
    }
}