package com.ascended.service;

import com.ascended.entity.ResumeReview;
import com.ascended.entity.Student;
import com.ascended.repository.ResumeReviewRepository;
import com.ascended.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
private ResumeReviewRepository resumeReviewRepository;

    @Autowired
    private StudentRepository studentRepository;

    // ================= REGISTER STUDENT =================

    public Student registerStudent(Student student){

        if(studentRepository.findByEmail(student.getEmail()) != null){
            throw new RuntimeException("Email already exists.");
        }

        if(studentRepository.findByEnrollmentNo(student.getEnrollmentNo()) != null){
            throw new RuntimeException("Enrollment Number already exists.");
        }

        String studentId = generateStudentId(
                student.getEnrollmentNo(),
                student.getDepartment()
        );

        student.setStudentId(studentId);

        student.setCareerReadiness(0);

        return studentRepository.save(student);

    }

    // ================= LOGIN =================

    public Student loginStudent(String studentId,String password){

        Student student =
                studentRepository.findByStudentIdAndPassword(studentId,password);

        if(student==null){

            throw new RuntimeException("Invalid Credentials");

        }

        return student;

    }
    // ================= GET ALL STUDENTS =================

    public List<Student> getAllStudents(){

        return studentRepository.findAll();

    }

    // ================= GET STUDENT =================

    public Student getStudentById(String studentId) {
        return studentRepository.findById(studentId).orElse(null);
    }

    // ================= UPDATE =================

   public Student updateStudent(Student student){

    Student existing =
    studentRepository.findByStudentId(student.getStudentId());


    if(existing == null){
        throw new RuntimeException("Student not found");
    }


    existing.setFullName(student.getFullName());
    existing.setEmail(student.getEmail());
    existing.setPhone(student.getPhone());
    existing.setDepartment(student.getDepartment());
    existing.setCgpa(student.getCgpa());


    // keep old password
    existing.setPassword(existing.getPassword());

    // keep other existing data
    existing.setEnrollmentNo(existing.getEnrollmentNo());
    existing.setYear(existing.getYear());
    existing.setMentorId(existing.getMentorId());
    if(student.getResume()!=null){
    existing.setResume(student.getResume());
}

if(student.getLinkedin()!=null){
    existing.setLinkedin(student.getLinkedin());
}

if(student.getGithub()!=null){
    existing.setGithub(student.getGithub());
}

if(student.getPortfolio()!=null){
    existing.setPortfolio(student.getPortfolio());
}


    return studentRepository.save(existing);

}
    // ================= DELETE =================

    public void deleteStudent(String studentId) {
        studentRepository.deleteById(studentId);
    }

    // ================= STUDENT ID GENERATOR =================

    private String generateStudentId(String enrollmentNo, String department){

        String year = enrollmentNo.substring(0,2);

        long count = studentRepository.countByDepartment(department);

        count++;

        return "STU"
                + year
                + department.toUpperCase()
                + String.format("%03d", count);
    }

    public Student getStudent(String studentId){

        return studentRepository.findByStudentId(studentId);

    }

    public List<Student> getStudentsByMentor(String mentorId){

    return studentRepository.findByMentorId(mentorId);

}


public void createResumeReview(Student student){

    ResumeReview existing =
    resumeReviewRepository
    .findByStudentIdAndStatus(
            student.getStudentId(),
            "Pending"
    );

    if(existing!=null){
        return;
    }

    ResumeReview review = new ResumeReview();

    review.setStudentId(student.getStudentId());
    review.setMentorId(student.getMentorId());
    review.setStatus("Pending");
    review.setFeedback(null);

    resumeReviewRepository.save(review);
}

public int getAverageReadiness(String mentorId){

    List<Student> students =
            studentRepository.findByMentorId(mentorId);


    if(students.isEmpty())
        return 0;


    int total = 0;


    for(Student student : students){

        total += student.getCareerReadiness();

    }


    return total / students.size();

}


public Student assignMentor(
        String studentId,
        String mentorId
){

    Student student =
        studentRepository.findByStudentId(studentId);


    if(student == null){
        return null;
    }


    student.setMentorId(mentorId);


    return studentRepository.save(student);

}

}

