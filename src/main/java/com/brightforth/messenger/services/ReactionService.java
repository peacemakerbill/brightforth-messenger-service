package com.brightforth.messenger.services;

import com.brightforth.messenger.models.MessageReaction;
import com.brightforth.messenger.models.enums.ReactionType;
import com.brightforth.messenger.repositories.MessageReactionRepository;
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