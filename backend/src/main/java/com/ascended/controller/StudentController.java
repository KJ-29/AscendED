package com.ascended.controller;

import java.util.Map;
import com.ascended.entity.Student;
import com.ascended.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // Register Student
    @PostMapping("/register")
    public Student registerStudent(@RequestBody Student student){

        return studentService.registerStudent(student);

    }

    // Get All Students
    @GetMapping("/all")
    public List<Student> getAllStudents(){

        return studentService.getAllStudents();

    }

    // Get Student By ID
    @GetMapping("/{studentId}")
    public Student getStudent(@PathVariable String studentId) {
        return studentService.getStudentById(studentId);
    }

    // Update Student
    @PutMapping("/update")
public Student updateStudent(@RequestBody Student student){

    System.out.println(student.getStudentId());
    System.out.println(student.getPhone());
    System.out.println(student.getCgpa());

    return studentService.updateStudent(student);

}

    // ================= LOGIN =================

    @PostMapping("/login")
    public Student loginStudent(@RequestBody Map<String, String> loginData){

        String studentId = loginData.get("studentId");
        String password = loginData.get("password");

        Student student = studentService.loginStudent(studentId, password);

        if(student == null){
            throw new RuntimeException("Invalid Student ID or Password");
        }

        return student;
    }

    // Delete Student
    @DeleteMapping("/{studentId}")
    public String deleteStudent(@PathVariable String studentId) {
        studentService.deleteStudent(studentId);
        return "Student Deleted Successfully";
    }


    @GetMapping("/mentor/{mentorId}")
public List<Student> getStudentsByMentor(
        @PathVariable String mentorId){

    return studentService.getStudentsByMentor(mentorId);

}

@PostMapping("/resume-submit/{studentId}")
public String submitResume(
@PathVariable String studentId,
@RequestBody Student student){

    student.setStudentId(studentId);

    Student updatedStudent =
            studentService.updateStudent(student);

    studentService.createResumeReview(updatedStudent);

    return "Resume Submitted Successfully";
}

@GetMapping("/mentor/count/{mentorId}")
public long getMentorStudentCount(
        @PathVariable String mentorId){

    return studentService.getStudentsByMentor(mentorId).size();

}


@GetMapping("/mentor/readiness/{mentorId}")
public int getMentorReadiness(
        @PathVariable String mentorId){

    return studentService
            .getAverageReadiness(mentorId);

}

@PutMapping("/assign-mentor/{studentId}/{mentorId}")
public Student assignMentor(
        @PathVariable String studentId,
        @PathVariable String mentorId
){

    return studentService.assignMentor(
            studentId,
            mentorId
    );

}

@GetMapping("/mentor-id/{studentId}")
public String getMentorId(
        @PathVariable String studentId){

    Student student =
            studentService.getStudentById(studentId);

    return student.getMentorId();

}
}