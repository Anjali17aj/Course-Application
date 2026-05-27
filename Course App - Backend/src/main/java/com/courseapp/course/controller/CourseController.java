package com.courseapp.course.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.courseapp.course.entity.Course;
import com.courseapp.course.dto.CourseRequest;
import com.courseapp.course.service.CourseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

	private static final String COURSE_ID = "{courseId:\\d+}";

	private final CourseService courseService;

	public CourseController(CourseService courseService) {
		this.courseService = courseService;
	}

	@GetMapping
	public Page<Course> getCourses(
			@PageableDefault(size = 10) Pageable pageable,
			@RequestParam(required = false) String title) {
		return courseService.getCourses(pageable, title);
	}

	@PostMapping
	public ResponseEntity<Course> addCourse(@Valid @RequestBody CourseRequest request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(courseService.addCourse(request));
	}

	@GetMapping(COURSE_ID)
	public Course getCourse(@PathVariable Long courseId) {
		return courseService.getCourse(courseId);
	}

	@PutMapping(COURSE_ID)
	public Course updateCourse(
			@PathVariable Long courseId,
			@Valid @RequestBody CourseRequest request) {
		return courseService.updateCourse(courseId, request);
	}

	@DeleteMapping(COURSE_ID)
	public ResponseEntity<Void> deleteCourse(@PathVariable Long courseId) {
		courseService.deleteCourse(courseId);
		return ResponseEntity.noContent().build();
	}
}
