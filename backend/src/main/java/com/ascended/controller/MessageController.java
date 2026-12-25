package com.ascended.controller;

import com.ascended.entity.Message;
import com.ascended.service.MessageService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/messages")
@CrossOrigin(origins = "*")
public class MessageController {

    @Autowired
    private MessageService messageService;

    @PostMapping("/send")
    public Message sendMessage(
            @RequestBody Message message) {

        return messageService.sendMessage(message);
    }

    @GetMapping("/student/{studentId}")
    public List<Message> getStudentMessages(
            @PathVariable String studentId) {

        return messageService
                .getStudentMessages(studentId);
    }

    @GetMapping("/mentor/{mentorId}")
    public List<Message> getMentorMessages(
            @PathVariable String mentorId) {

        return messageService
                .getMentorMessages(mentorId);
    }

    @GetMapping("/conversation")
    public List<Message> getConversation(
            @RequestParam String studentId,
            @RequestParam String mentorId) {

        return messageService
                .getConversation(studentId, mentorId);
    }

    @GetMapping("/cdc/{studentId}")
    public List<Message> getCDCConversation(
            @PathVariable String studentId) {

        return messageService
                .getCDCConversation(studentId);
    }

    @GetMapping("/cdc/all")
public List<Message> getAllCDCMessages() {

    return messageService.getAllCDCMessages();
}
}