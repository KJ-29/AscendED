package com.ascended.service;

import com.ascended.entity.Notification;
import com.ascended.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // Create Notification
    public Notification createNotification(Notification notification){

        notification.setStatus("Unread");

        return notificationRepository.save(notification);

    }

    // Get All Notifications
    public List<Notification> getAllNotifications(){

        return notificationRepository.findAll();

    }

    // Get Notifications By Receiver
    public List<Notification> getNotificationsByReceiver(String receiver){

        return notificationRepository.findByReceiver(receiver);

    }

    // Mark as Read
    public Notification markAsRead(Integer id){

        Notification notification =
                notificationRepository.findById(id).orElse(null);

        if(notification == null){

            return null;

        }

        notification.setStatus("Read");

        return notificationRepository.save(notification);

    }

    // Delete Notification
    public void deleteNotification(Integer id){

        notificationRepository.deleteById(id);

    }

}