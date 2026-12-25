package com.ascended.repository;

import com.ascended.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepository
        extends JpaRepository<Message, Long> {

    List<Message> findByStudentIdOrderBySentAtAsc(
            String studentId
    );

    List<Message> findByMentorIdOrderBySentAtAsc(
            String mentorId
    );

    List<Message> findByStudentIdAndMentorIdOrderBySentAtAsc(
            String studentId,
            String mentorId
    );

    List<Message> findByStudentIdAndReceiverTypeOrderBySentAtAsc(
            String studentId,
            String receiverType
    );

    List<Message> findByReceiverTypeOrderBySentAtAsc(
        String receiverType
);
}