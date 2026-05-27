package com.courseapp.course.dto;

import jakarta.validation.constraints.NotBlank;

public record CourseRequest(
		@NotBlank(message = "Title is required") String title,
		@NotBlank(message = "Description is required") String description) {
}
