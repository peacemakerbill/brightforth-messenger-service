package com.brightforth.messenger.hub.repository;

import com.brightforth.messenger.hub.entity.StorageSettings;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StorageSettingsRepository extends MongoRepository<StorageSettings, String> {
}
