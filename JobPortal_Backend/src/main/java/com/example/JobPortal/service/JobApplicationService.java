package com.example.JobPortal.service;

import com.example.JobPortal.model.JobApplication;
import java.util.List;

public interface JobApplicationService {
    JobApplication applyJob(Long userId, Long jobId);
    List<JobApplication> getApplicationsByUser(Long userId);
    List<JobApplication> getApplicationsByJob(Long jobId);
    void deleteApplication(Long applicationId);
}