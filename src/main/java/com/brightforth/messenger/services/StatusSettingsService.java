package com.brightforth.messenger.services;

import com.brightforth.messenger.config.StatusProperties;
import com.brightforth.messenger.models.StatusSettings;
import com.brightforth.messenger.repositories.StatusSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

/**
 * The status settings the administrators control. Until one is changed, the value from application.yml
 * (status.max-video-seconds) applies. The value is cached for a few seconds, because every upload asks for it.
 */
@Service
@RequiredArgsConstructor
public class StatusSettingsService {

    public static final int LEAST_SECONDS = 5;
    public static final int MOST_SECONDS = 300;

    private static final long CACHE_MILLIS = 5_000;

    private final StatusSettingsRepository repository;
    private final StatusProperties props;

    private volatile int cachedSeconds;
    private volatile long cachedAt;

    /** The longest video, in seconds, that can be posted as a status right now. */
    public int maxVideoSeconds() {
        long now = System.currentTimeMillis();
        if (cachedAt != 0 && now - cachedAt < CACHE_MILLIS) return cachedSeconds;
        int value = repository.findById(StatusSettings.ID)
                .map(StatusSettings::getMaxVideoSeconds)
                .filter(seconds -> seconds > 0)
                .orElse(props.getMaxVideoSeconds());
        value = within(value);
        cachedSeconds = value;
        cachedAt = now;
        return value;
    }

    public int setMaxVideoSeconds(int seconds, String adminId) {
        int value = within(seconds);
        StatusSettings settings = repository.findById(StatusSettings.ID).orElseGet(StatusSettings::new);
        settings.setMaxVideoSeconds(value);
        settings.setUpdatedBy(adminId);
        settings.setUpdatedAt(LocalDateTime.now());
        repository.save(settings);
        cachedSeconds = value;
        cachedAt = System.currentTimeMillis();
        return value;
    }

    private static int within(int seconds) {
        return Math.min(MOST_SECONDS, Math.max(LEAST_SECONDS, seconds));
    }
}
