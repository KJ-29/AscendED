package com.ascended.repository;

import com.ascended.entity.Student;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, String> {

    @Query("SELECT s.department, COUNT(s) FROM Student s GROUP BY s.department")
    List<Object[]> getDepartmentWiseStudents();

    List<Student> findAll();
    Student findByEmail(String email);

    Student findByEnrollmentNo(String enrollmentNo);

    Student findByStudentId(String studentId);

    Student findByStudentIdAndPassword(String studentId, String password);

    long countByDepartment(String department);

    List<Student> findByMentorId(String mentorId);

    List<Student> findByDepartment(String department);

List<Student> findByYear(Integer year);

List<Student> findByCgpaGreaterThanEqual(Double cgpa);


long countByMentorIdIsNotNull();

long countByMentorIdIsNull();
}

