package com.courseapp.course.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.courseapp.course.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

	Page<Course> findByTitleContainingIgnoreCase(String title, Pageable pageable);
}
