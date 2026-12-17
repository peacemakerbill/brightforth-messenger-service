package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.StorageSettings;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StorageSettingsRepository extends MongoRepository<StorageSettings, String> {
}
