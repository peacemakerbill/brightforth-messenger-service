package com.brightforth.messenger.hub.repository;

import com.brightforth.messenger.hub.entity.UserNotification;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface UserNotificationRepository extends MongoRepository<UserNotification, String> {

    List<UserNotification> findByUserId(String userId, Pageable pageable);

    long countByUserIdAndReadFalse(String userId);

    long deleteByUserId(String userId);

    /** True when an email for one of these types was already requested for this person and chat after the given time. */
    boolean existsByUserIdAndChatIdAndTypeInAndEmailedAtAfter(String userId, String chatId,
            java.util.Collection<com.brightforth.messenger.hub.enums.NotificationType> types, java.time.LocalDateTime after);
}
