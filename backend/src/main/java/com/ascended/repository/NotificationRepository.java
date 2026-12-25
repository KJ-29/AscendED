package com.ascended.repository;

import com.ascended.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification,Integer>{

    List<Notification> findByReceiver(String receiver);

}