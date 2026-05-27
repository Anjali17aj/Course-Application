package com.courseapp.course.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.courseapp.course.entity.Course;
import com.courseapp.course.dto.CourseRequest;

public interface CourseService {

	Page<Course> getCourses(Pageable pageable, String title);

	Course getCourse(Long courseId);

	Course addCourse(CourseRequest request);

	Course updateCourse(Long courseId, CourseRequest request);

	void deleteCourse(Long courseId);
}
