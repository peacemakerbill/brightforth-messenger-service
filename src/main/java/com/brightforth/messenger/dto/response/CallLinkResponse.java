package com.brightforth.messenger.dto.response;

import com.brightforth.messenger.models.enums.CallType;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

/** One call link as the person who made it sees it in their list of links. */
@Data
public class CallLinkResponse {
    private String id;
    private String title;
    private CallType type;
    /** ACTIVE, EXPIRED, ENDED or REVOKED. */
    private String state;
    /** The address to share. Only set while the link works. */
    private String url;
    private LocalDateTime createdAt;
    private LocalDateTime expiresAt;
    private boolean locked;
    /** People in the call right now. */
    private int joinedNow;
    /** How many times someone other than the owner joined through the link. */
    private int totalJoins;
    /** Names of the people who joined through the link. */
    private List<String> people;
    /** The longest a link can last from now, in hours. */
    private int maxHours;
}
