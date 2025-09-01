package com.example.JobPortal.service;

import com.example.JobPortal.model.Job;
import com.example.JobPortal.model.JobApplication;
import com.example.JobPortal.model.User;
import com.example.JobPortal.repository.JobApplicationRepository;
import com.example.JobPortal.repository.JobRepository;
import com.example.JobPortal.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobApplicationServiceImpl implements JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobApplicationServiceImpl(JobApplicationRepository jobApplicationRepository,
                                     JobRepository jobRepository,
                                     UserRepository userRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    @Override
    public JobApplication applyJob(Long userId, Long jobId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        String role = user.getRole();
        if (!"APPLICANT".equalsIgnoreCase(role) && !"JOB_SEEKER".equalsIgnoreCase(role)) {
            throw new RuntimeException("Only Job Seekers can apply for jobs");
        }

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found with id: " + jobId));

        if (jobApplicationRepository.existsByUserAndJob(user, job)) {
            throw new RuntimeException("Already applied for this job");
        }

        JobApplication application = new JobApplication();
        application.setUser(user);
        application.setJob(job);

        return jobApplicationRepository.save(application);
    }

    @Override
    public List<JobApplication> getApplicationsByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return jobApplicationRepository.findByUser(user);
    }

    @Override
    public List<JobApplication> getApplicationsByJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found with id: " + jobId));
        return jobApplicationRepository.findByJob(job);
    }

    @Override
    public void deleteApplication(Long applicationId) {
        if (!jobApplicationRepository.existsById(applicationId)) {
            throw new RuntimeException("Application not found with id: " + applicationId);
        }
        jobApplicationRepository.deleteById(applicationId);
    }
}