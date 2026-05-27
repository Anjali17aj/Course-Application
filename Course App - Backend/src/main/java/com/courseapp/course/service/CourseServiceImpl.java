package com.courseapp.course.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import com.courseapp.course.entity.Course;
import com.courseapp.course.dto.CourseRequest;
import com.courseapp.course.exception.ResourceNotFoundException;
import com.courseapp.course.repository.CourseRepository;

@Service
@Transactional
public class CourseServiceImpl implements CourseService {

	private static final Logger log = LoggerFactory.getLogger(CourseServiceImpl.class);

	private final CourseRepository courseRepository;

	public CourseServiceImpl(CourseRepository courseRepository) {
		this.courseRepository = courseRepository;
	}

	@Override
	@Transactional(readOnly = true)
	public Page<Course> getCourses(Pageable pageable, String title) {
		if (StringUtils.hasText(title)) {
			return courseRepository.findByTitleContainingIgnoreCase(title.trim(), pageable);
		}
		return courseRepository.findAll(pageable);
	}

	@Override
	@Transactional(readOnly = true)
	public Course getCourse(Long courseId) {
		return courseRepository.findById(courseId)
				.orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
	}

	@Override
	public Course addCourse(CourseRequest request) {
		Course course = new Course(request.title(), request.description());
		Course saved = courseRepository.save(course);
		log.info("event=course_created courseId={} title=\"{}\"", saved.getId(), saved.getTitle());
		return saved;
	}

	@Override
	public Course updateCourse(Long courseId, CourseRequest request) {
		Course existing = courseRepository.findById(courseId)
				.orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
		existing.setTitle(request.title());
		existing.setDescription(request.description());
		Course updated = courseRepository.save(existing);
		log.info("event=course_updated courseId={} title=\"{}\"", updated.getId(), updated.getTitle());
		return updated;
	}

	@Override
	public void deleteCourse(Long courseId) {
		if (!courseRepository.existsById(courseId)) {
			throw new ResourceNotFoundException("Course", courseId);
		}
		courseRepository.deleteById(courseId);
		log.info("event=course_deleted courseId={}", courseId);
	}
}
