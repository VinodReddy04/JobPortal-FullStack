package com.example.JobPortal.repository;

import com.example.JobPortal.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByPostedByEmail(String postedByEmail);
}