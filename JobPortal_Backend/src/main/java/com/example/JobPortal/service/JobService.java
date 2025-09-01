package com.example.JobPortal.service;

import com.example.JobPortal.dto.JobDTO;
import java.util.List;

public interface JobService {
    JobDTO postJob(JobDTO jobDTO);
    List<JobDTO> getAllJobs();
    List<JobDTO> getJobsByRecruiter(String email);
    JobDTO getJobById(Long id);
}