package com.brightforth.messenger.hub.dto.request;

import com.brightforth.messenger.hub.enums.CallRole;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CallRoleRequest {

    /** COHOST or MEMBER. HOST hands the host role over: the person who asked becomes a co-host. */
    @NotNull
    private CallRole role;
}
