package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.CallSettings;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CallSettingsRepository extends MongoRepository<CallSettings, String> {
}
