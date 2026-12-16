package com.brightforth.messenger.hub.enums;

/** One person's one action on a status. A person has at most one of each kind per status. */
public enum StatusActivityKind {
    VIEW,
    LIKE,
    REACTION
}