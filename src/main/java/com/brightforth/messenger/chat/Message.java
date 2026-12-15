package com.brightforth.messenger.chat;

import java.time.Instant;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("messages")
@CompoundIndex(name = "safe_retry", def = "{'conversationId': 1, 'senderId': 1, 'clientId': 1}", unique = true)
public class Message {
    @Id public String id;
    public String conversationId;
    public String senderId;
    public String clientId;
    public String text;
    public Instant createdAt = Instant.now();

    public Message() {}
}
