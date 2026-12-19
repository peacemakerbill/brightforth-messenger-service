package com.brightforth.messenger.dto.request;

import java.util.List;
import lombok.Data;

@Data
public class ForwardMessageRequest {

    // The chats to send a copy to. At most ten, and the person must belong to each.
    private List<String> chatIds;
}
