package com.brightforth.messenger.dto.request;

import lombok.Data;

@Data
public class RenameCallLinkRequest {

    /** The new name. Empty or missing removes the name. */
    private String title;
}
