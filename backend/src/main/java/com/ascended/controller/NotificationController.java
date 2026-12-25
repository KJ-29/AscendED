package com.ascended.controller;

import com.ascended.entity.Notification;
import com.ascended.service.NotificationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping("/{studentId}")
    public List<Notification> getNotifications(
            @PathVariable String studentId) {

        return notificationService
                .getNotificationsByReceiver(studentId);
    }

    @PutMapping("/read/{id}")
    public Notification markAsRead(
            @PathVariable Integer id) {

        return notificationService.markAsRead(id);
    }
}