package com.brightforth.messenger.models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/** Status settings that the administrators change from the dashboard. One record, with the id "status". */
@Data
@Document(collection = "hub_status_settings")
public class StatusSettings {

    public static final String ID = "status";

    @Id
    private String id = ID;

    /** The longest video, in seconds, that a person can post as a status. */
    private int maxVideoSeconds;

    private String updatedBy;
    private LocalDateTime updatedAt;
}
