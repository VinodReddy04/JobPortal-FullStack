package com.example.JobPortal.service;

import com.example.JobPortal.dto.JobDTO;
import com.example.JobPortal.model.Job;
import com.example.JobPortal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobServiceImpl implements JobService {

    @Autowired
    private JobRepository jobRepository;

    private JobDTO convertToDTO(Job job) {
        return JobDTO.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .company(job.getCompany())
                .location(job.getLocation())
                .salary(job.getSalary())
                .postedByEmail(job.getPostedByEmail())
                .build();
    }

    private Job convertToEntity(JobDTO dto) {
        return Job.builder()
                .id(dto.getId())
                .title(dto.getTitle())
                .description(dto.getDescription())
                .company(dto.getCompany())
                .location(dto.getLocation())
                .salary(dto.getSalary())
                .postedByEmail(dto.getPostedByEmail())
                .build();
    }

    @Override
    public JobDTO postJob(JobDTO jobDTO) {
        Job job = convertToEntity(jobDTO);
        return convertToDTO(jobRepository.save(job));
    }

    @Override
    public List<JobDTO> getAllJobs() {
        return jobRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<JobDTO> getJobsByRecruiter(String email) {
        return jobRepository.findByPostedByEmail(email)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public JobDTO getJobById(Long id) {
        return jobRepository.findById(id)
                .map(this::convertToDTO)
                .orElse(null);
    }
}