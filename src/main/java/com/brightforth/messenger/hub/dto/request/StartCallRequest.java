package com.brightforth.messenger.hub.dto.request;

import com.brightforth.messenger.hub.enums.CallType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StartCallRequest {

    @NotBlank
    private String chatId;

    @NotNull
    private CallType type;
}
