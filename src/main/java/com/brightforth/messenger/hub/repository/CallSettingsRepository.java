package com.brightforth.messenger.hub.repository;

import com.brightforth.messenger.hub.entity.CallSettings;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CallSettingsRepository extends MongoRepository<CallSettings, String> {
}
