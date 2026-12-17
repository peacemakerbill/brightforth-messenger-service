package com.brightforth.messenger.exceptions;

public class ChatNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public ChatNotFoundException(String message) {
        super(message);
    }
}