package com.ascended.service;

import com.ascended.entity.Announcement;
import com.ascended.entity.Student;
import com.ascended.repository.AnnouncementRepository;
import com.ascended.repository.StudentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ascended.entity.Notification;
import com.ascended.repository.NotificationRepository;

import java.util.List;

@Service
public class AnnouncementService {

    @Autowired
    private AnnouncementRepository announcementRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
private NotificationRepository notificationRepository;

    public Announcement createAnnouncement(Announcement announcement) {

        Announcement saved =
                announcementRepository.save(announcement);

        List<Student> students =
                studentRepository.findAll();

        for (Student student : students) {

            boolean eligible = true;

            // Department eligibility
            if (announcement.getDepartment() != null &&
                !announcement.getDepartment().equalsIgnoreCase("All")) {

                if (student.getDepartment() == null ||
                    !announcement.getDepartment()
                        .equalsIgnoreCase(student.getDepartment())) {

                    eligible = false;
                }
            }

            // Year eligibility
            if (announcement.getYear() != null &&
                !announcement.getYear().equalsIgnoreCase("All")) {

                if (student.getYear() == null ||
                    !announcement.getYear()
                        .equals(String.valueOf(student.getYear()))) {

                    eligible = false;
                }
            }

            // CGPA eligibility
            if (announcement.getMinCgpa() != null) {

                if (student.getCgpa() == null ||
                    student.getCgpa() < announcement.getMinCgpa()) {

                    eligible = false;
                }
            }

            // Eligible student
            if (eligible) {

    System.out.println(
        "Eligible Student: " + student.getStudentId()
    );

    Notification notification = new Notification();

    notification.setTitle(saved.getTitle());

    notification.setMessage(saved.getDescription());

    notification.setReceiver(student.getStudentId());

    notification.setStatus("Unread");

    notification.setDate(saved.getDate());

    notificationRepository.save(notification);
}
        }

        return saved;
    }

    public List<Announcement> getAllAnnouncements() {

        return announcementRepository.findAll();
    }

    public void deleteAnnouncement(Integer id) {

        announcementRepository.deleteById(id);
    }
}