package com.example.JobPortal.controller;

import com.example.JobPortal.model.Job;
import com.example.JobPortal.model.JobApplication;
import com.example.JobPortal.model.User;
import com.example.JobPortal.service.JobApplicationService;
import com.example.JobPortal.repository.JobRepository;
import com.example.JobPortal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "http://localhost:3000")
public class JobApplicationController {

    @Autowired
    private JobApplicationService jobApplicationService;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/apply")
    public ResponseEntity<String> applyForJob(
            @RequestParam("userId") Long userId,
            @RequestParam("jobId") Long jobId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"JOBSEEKER".equalsIgnoreCase(user.getRole()) && !"APPLICANT".equalsIgnoreCase(user.getRole())) {
            return ResponseEntity.badRequest().body("Only Job Seekers can apply for jobs.");
        }

        try {
            jobApplicationService.applyJob(userId, jobId);
            return ResponseEntity.ok("Application submitted successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/my-applications/{userId}")
    public ResponseEntity<List<JobApplication>> getMyApplications(@PathVariable Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"JOBSEEKER".equalsIgnoreCase(user.getRole()) && !"APPLICANT".equalsIgnoreCase(user.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        List<JobApplication> applications = jobApplicationService.getApplicationsByUser(userId);
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/my-jobs")
    public ResponseEntity<List<Job>> getJobsPostedByRecruiter(@RequestParam String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));

        if (!"RECRUITER".equalsIgnoreCase(recruiter.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        List<Job> jobs = jobRepository.findByPostedByEmail(recruiterEmail);
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/{jobId}/applicants")
    public ResponseEntity<List<JobApplication>> getApplicantsByJob(@PathVariable Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        return ResponseEntity.ok(jobApplicationService.getApplicationsByJob(jobId));
    }
}