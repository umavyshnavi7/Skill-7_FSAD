package com.university.courses;

import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final Map<Long, Course> store = new HashMap<>();
    private final AtomicLong idGen = new AtomicLong(1);

    public List<Course> getAll() {
        return new ArrayList<>(store.values());
    }

    public Optional<Course> getById(Long id) {
        return Optional.ofNullable(store.get(id));
    }

    public Course create(Course course) {
        long id = idGen.getAndIncrement();
        course.setCourseId(id);
        store.put(id, course);
        return course;
    }

    public Optional<Course> update(Long id, Course updated) {
        if (!store.containsKey(id)) return Optional.empty();
        updated.setCourseId(id);
        store.put(id, updated);
        return Optional.of(updated);
    }

    public boolean delete(Long id) {
        return store.remove(id) != null;
    }

    public List<Course> searchByTitle(String title) {
        return store.values().stream()
                .filter(c -> c.getTitle().equalsIgnoreCase(title))
                .collect(Collectors.toList());
    }
}
