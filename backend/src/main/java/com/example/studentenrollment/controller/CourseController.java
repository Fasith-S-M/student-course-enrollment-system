package com.example.studentenrollment.controller;

import com.example.studentenrollment.dto.CourseDto;
import com.example.studentenrollment.dto.MessageResponse;
import com.example.studentenrollment.entity.Course;
import com.example.studentenrollment.entity.User;
import com.example.studentenrollment.repository.CourseRepository;
import com.example.studentenrollment.repository.UserRepository;
import com.example.studentenrollment.repository.EnrollmentRepository;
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
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    EnrollmentRepository enrollmentRepository;

    @GetMapping
    public List<CourseDto> getAllCourses() {
        return courseRepository.findAll().stream().map(course -> {
            CourseDto dto = new CourseDto();
            dto.setId(course.getId());
            dto.setCourseCode(course.getCourseCode());
            dto.setCourseName(course.getCourseName());
            dto.setDescription(course.getDescription());
            dto.setCapacity(course.getCapacity());
            if (course.getLecturer() != null) {
                dto.setLecturerName(course.getLecturer().getName());
                dto.setLecturerId(course.getLecturer().getId());
            }
            return dto;
        }).collect(Collectors.toList());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('LECTURER')")
    public ResponseEntity<?> createCourse(@RequestBody CourseDto courseDto) {
        if (courseRepository.existsByCourseCode(courseDto.getCourseCode())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Course code already exists!"));
        }

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User lecturer = userRepository.findById(userDetails.getId()).orElseThrow();

        Course course = new Course();
        course.setCourseCode(courseDto.getCourseCode());
        course.setCourseName(courseDto.getCourseName());
        course.setDescription(courseDto.getDescription());
        course.setCapacity(courseDto.getCapacity());
        course.setLecturer(lecturer);

        courseRepository.save(course);

        return ResponseEntity.ok(new MessageResponse("Course created successfully!"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('LECTURER') or hasAuthority('ADMIN')")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        if (!courseRepository.existsById(id)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Course not found!"));
        }

        // Check if lecturer owns the course or if user is admin (implied by logic above
        // roughly, but strictly should check)
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ADMIN"));

        Course course = courseRepository.getReferenceById(id);
        if (!isAdmin && !course.getLecturer().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: You can only delete your own courses!"));
        }

        courseRepository.deleteById(id);
        return ResponseEntity.ok(new MessageResponse("Course deleted successfully!"));
    }
}
