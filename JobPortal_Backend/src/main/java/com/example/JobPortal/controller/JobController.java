package com.example.JobPortal.controller;

import com.example.JobPortal.dto.JobDTO;
import com.example.JobPortal.dto.UserDTO;
import com.example.JobPortal.service.JobService;
import com.example.JobPortal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin
public class JobController {

    @Autowired
    private JobService jobService;

    @Autowired
    private UserService userService;

    @PostMapping("/post")
    public ResponseEntity<?> postJob(@RequestBody JobDTO jobDTO) {
        String recruiterEmail = jobDTO.getPostedByEmail();

        UserDTO user = userService.getUserByEmail(recruiterEmail);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }

        if (!"RECRUITER".equalsIgnoreCase(user.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Only recruiters can post jobs");
        }

        JobDTO postedJob = jobService.postJob(jobDTO);
        return ResponseEntity.ok(postedJob);
    }

    @GetMapping("/all")
    public List<JobDTO> getAllJobs() {
        return jobService.getAllJobs();
    }

    @GetMapping("/recruiter/{email}")
    public List<JobDTO> getJobsByRecruiter(@PathVariable String email) {
        return jobService.getJobsByRecruiter(email);
    }

    @GetMapping("/{id}")
    public JobDTO getJobById(@PathVariable Long id) {
        return jobService.getJobById(id);
    }
}