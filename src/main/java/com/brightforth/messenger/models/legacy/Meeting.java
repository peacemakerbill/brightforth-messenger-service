package com.brightforth.messenger.models.legacy;

import java.time.Instant;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("meetings")

public class Meeting {
    @Id public String id;
    public String hostId;
    public String title;
    public Instant startsAt;
    public List<String> invitees = List.of();
    public Instant createdAt = Instant.now();

    public Meeting() {}
}
