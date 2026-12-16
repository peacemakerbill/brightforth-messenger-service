package com.brightforth.messenger.hub.service;

import com.brightforth.messenger.hub.entity.MessageReaction;
import com.brightforth.messenger.hub.enums.ReactionType;
import com.brightforth.messenger.hub.repository.MessageReactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReactionService {

    private final MessageReactionRepository reactionRepository;

    public void addReaction(String messageId, String userId, ReactionType reactionType) {
        MessageReaction reaction = new MessageReaction();
        reaction.setMessageId(messageId);
        reaction.setUserId(userId);
        reaction.setReactionType(reactionType);
        reactionRepository.save(reaction);
    }
}