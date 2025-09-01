package com.example.JobPortal.repository;

import com.example.JobPortal.model.Job;
import com.example.JobPortal.model.JobApplication;
import com.example.JobPortal.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    boolean existsByUserAndJob(User user, Job job);

    List<JobApplication> findByUser(User user);

    List<JobApplication> findByJob(Job job);
}