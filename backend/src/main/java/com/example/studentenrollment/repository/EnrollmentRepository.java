package com.example.studentenrollment.repository;

import com.example.studentenrollment.entity.Enrollment;
import com.example.studentenrollment.entity.Course;
import com.example.studentenrollment.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByStudent(User student);
    List<Enrollment> findByCourse(Course course);
    Optional<Enrollment> findByStudentAndCourse(User student, Course course);
    long countByCourse(Course course);
}
