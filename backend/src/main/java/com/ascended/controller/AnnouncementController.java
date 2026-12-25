package com.ascended.controller;

import com.ascended.entity.Announcement;
import com.ascended.service.AnnouncementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/announcements")
@CrossOrigin(origins="*")
public class AnnouncementController {

    @Autowired
    private AnnouncementService service;

    @PostMapping("/create")
    public Announcement create(
            @RequestBody Announcement announcement){

        return service.createAnnouncement(
                announcement
        );

    }

    @GetMapping("/all")
    public List<Announcement> getAll(){

        return service.getAllAnnouncements();

    }

    @DeleteMapping("/{id}")
    public void delete(
            @PathVariable Integer id){

        service.deleteAnnouncement(id);

    }

}