package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.StatusSettings;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StatusSettingsRepository extends MongoRepository<StatusSettings, String> {
}
