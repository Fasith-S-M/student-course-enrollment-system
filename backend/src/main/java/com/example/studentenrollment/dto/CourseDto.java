package com.example.studentenrollment.dto;

import lombok.Data;

@Data
public class CourseDto {
    private Long id;
    private String courseCode;
    private String courseName;
    private String description;
    private Integer capacity;
    private String lecturerName;
    private Long lecturerId;
}
