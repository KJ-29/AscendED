package com.ascended.dto;

public class AnalyticsDTO {

    private long totalStudents;
    private long totalMentors;
    private long totalOpportunities;

    private int averageReadiness;

    private long assignedStudents;
    private long unassignedStudents;

    private long totalApplications;
private long totalSavedOpportunities;

    public AnalyticsDTO() {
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

    public long getAssignedStudents() {
        return assignedStudents;
    }

    public void setAssignedStudents(long assignedStudents) {
        this.assignedStudents = assignedStudents;
    }

    public long getUnassignedStudents() {
        return unassignedStudents;
    }

    public void setUnassignedStudents(long unassignedStudents) {
        this.unassignedStudents = unassignedStudents;
    }

    public long getTotalApplications() {
    return totalApplications;
}

public void setTotalApplications(long totalApplications) {
    this.totalApplications = totalApplications;
}

public long getTotalSavedOpportunities() {
    return totalSavedOpportunities;
}

public void setTotalSavedOpportunities(long totalSavedOpportunities) {
    this.totalSavedOpportunities = totalSavedOpportunities;
}
}