package com.brightforth.messenger.models.legacy;

import java.time.Instant;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("conversations")

public class Conversation {
    @Id public String id;
    /** PRIVATE or GROUP */
    public String type;
    public String name;
    public List<String> members = List.of();
    @org.springframework.data.mongodb.core.index.Indexed(unique = true, sparse = true) public String pairKey;
    public Instant createdAt = Instant.now();

    public Conversation() {}
}
