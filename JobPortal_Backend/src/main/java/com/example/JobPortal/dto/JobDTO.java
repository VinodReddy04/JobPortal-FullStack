package com.example.JobPortal.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobDTO {

    private Long id;
    private String title;
    private String description;
    private String company;
    private String location;
    private String salary;
    private String postedByEmail;
}
