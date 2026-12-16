package com.brightforth.messenger.hub.controller;

import com.brightforth.messenger.hub.dto.request.CallSettingsRequest;
import com.brightforth.messenger.hub.dto.response.CallSettingsResponse;
import com.brightforth.messenger.hub.security.CurrentUserResolver;
import com.brightforth.messenger.hub.service.CallRecordingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * The call switches the administrators control from the dashboard. Everyone can read them (the app hides recording when it
 * is off), only an administrator can change them.
 */
@RestController
@RequestMapping("/api/v1/call-settings")
@RequiredArgsConstructor
public class CallSettingsController {

    private final CallRecordingService recordingService;
    private final CurrentUserResolver currentUserResolver;

    @GetMapping
    public ResponseEntity<CallSettingsResponse> get(@RequestHeader("Authorization") String authHeader) {
        return ResponseEntity.ok(recordingService.settingsFor(currentUserResolver.resolve(authHeader)));
    }

    /** Administrators only: turns call recording on or off for everyone. */
    @PutMapping("/recording")
    public ResponseEntity<CallSettingsResponse> setRecording(
            @RequestBody CallSettingsRequest request,
            @RequestHeader("Authorization") String authHeader) {

        return ResponseEntity.ok(recordingService.setEnabled(currentUserResolver.resolve(authHeader), request.isEnabled()));
    }
}
