package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.MessageReaction;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface MessageReactionRepository extends MongoRepository<MessageReaction, String> {

    List<MessageReaction> findByMessageId(String messageId);
}