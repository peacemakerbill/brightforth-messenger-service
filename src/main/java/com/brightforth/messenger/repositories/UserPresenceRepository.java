package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.UserPresence;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserPresenceRepository extends MongoRepository<UserPresence, String> {
}