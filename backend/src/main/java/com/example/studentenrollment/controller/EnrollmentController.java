package com.example.studentenrollment.controller;

import com.example.studentenrollment.dto.EnrollmentDto;
import com.example.studentenrollment.dto.MessageResponse;
import com.example.studentenrollment.entity.Course;
import com.example.studentenrollment.entity.Enrollment;
import com.example.studentenrollment.entity.User;
import com.example.studentenrollment.repository.CourseRepository;
import com.example.studentenrollment.repository.EnrollmentRepository;
import com.example.studentenrollment.repository.UserRepository;
import com.example.studentenrollment.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/enroll")
public class EnrollmentController {

    @Autowired
    EnrollmentRepository enrollmentRepository;

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    UserRepository userRepository;

    @PostMapping("/{courseId}")
    @PreAuthorize("hasAuthority('STUDENT')")
    public ResponseEntity<?> enrollInCourse(@PathVariable Long courseId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User student = userRepository.findById(userDetails.getId()).orElseThrow();

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Error: Course not found."));

        // Check if already enrolled
        if (enrollmentRepository.findByStudentAndCourse(student, course).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: You are already enrolled in this course!"));
        }

        // Check capacity
        long currentEnrollment = enrollmentRepository.countByCourse(course);
        if (currentEnrollment >= course.getCapacity()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Course is full!"));
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);

        enrollmentRepository.save(enrollment);

        return ResponseEntity.ok(new MessageResponse("Enrolled successfully!"));
    }

    @GetMapping("/my-courses")
    @PreAuthorize("hasAuthority('STUDENT')")
    public List<EnrollmentDto> getMyCourses() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User student = userRepository.findById(userDetails.getId()).orElseThrow();

        return enrollmentRepository.findByStudent(student).stream().map(enrollment -> {
            EnrollmentDto dto = new EnrollmentDto();
            dto.setId(enrollment.getId());
            dto.setStudentId(student.getId());
            dto.setStudentName(student.getName());
            dto.setCourseId(enrollment.getCourse().getId());
            dto.setCourseCode(enrollment.getCourse().getCourseCode());
            dto.setCourseName(enrollment.getCourse().getCourseName());
            dto.setEnrolledDate(enrollment.getEnrolledDate());
            return dto;
        }).collect(Collectors.toList());
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAuthority('LECTURER')")
    public ResponseEntity<?> getCourseEnrollments(@PathVariable Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Error: Course not found."));

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        // Strictly only allow the lecturer of the course to view enrollments
        if (!course.getLecturer().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(403)
                    .body(new MessageResponse("Error: Not authorized to view this course's enrollments."));
        }

        List<EnrollmentDto> dtos = enrollmentRepository.findByCourse(course).stream().map(enrollment -> {
            EnrollmentDto dto = new EnrollmentDto();
            dto.setId(enrollment.getId());
            dto.setStudentId(enrollment.getStudent().getId());
            dto.setStudentName(enrollment.getStudent().getName()); // Exposed to lecturer
            dto.setCourseId(course.getId());
            dto.setCourseCode(course.getCourseCode());
            dto.setCourseName(course.getCourseName());
            dto.setEnrolledDate(enrollment.getEnrolledDate());
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }
}
