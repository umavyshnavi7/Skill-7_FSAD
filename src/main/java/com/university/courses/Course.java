package com.university.courses;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public class Course {

    private Long courseId;

    @NotBlank(message = "Title is required")
    private String title;

    @Positive(message = "Duration must be positive")
    private int duration;

    @Positive(message = "Fee must be positive")
    private double fee;

    public Course() {}

    public Course(Long courseId, String title, int duration, double fee) {
        this.courseId = courseId;
        this.title = title;
        this.duration = duration;
        this.fee = fee;
    }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public int getDuration() { return duration; }
    public void setDuration(int duration) { this.duration = duration; }

    public double getFee() { return fee; }
    public void setFee(double fee) { this.fee = fee; }
}
