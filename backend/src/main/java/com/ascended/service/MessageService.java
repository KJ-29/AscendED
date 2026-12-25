package com.ascended.service;

import com.ascended.entity.Message;
import com.ascended.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageService {

    @Autowired
    private MessageRepository messageRepository;

    public Message sendMessage(Message message) {

        message.setSentAt(LocalDateTime.now());

        return messageRepository.save(message);
    }

    public List<Message> getStudentMessages(String studentId) {

        return messageRepository
                .findByStudentIdOrderBySentAtAsc(studentId);
    }

    public List<Message> getMentorMessages(String mentorId) {

        return messageRepository
                .findByMentorIdOrderBySentAtAsc(mentorId);
    }

    public List<Message> getConversation(
            String studentId,
            String mentorId) {

        return messageRepository
                .findByStudentIdAndMentorIdOrderBySentAtAsc(
                        studentId,
                        mentorId
                );
    }

    public List<Message> getCDCConversation(String studentId) {

        return messageRepository
                .findByStudentIdAndReceiverTypeOrderBySentAtAsc(
                        studentId,
                        "CDC"
                );
    }

    public List<Message> getAllCDCMessages() {

    return messageRepository
            .findByReceiverTypeOrderBySentAtAsc("CDC");
}
}