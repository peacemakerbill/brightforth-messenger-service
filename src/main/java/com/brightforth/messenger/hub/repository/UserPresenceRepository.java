package com.brightforth.messenger.hub.repository;

import com.brightforth.messenger.hub.entity.UserPresence;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserPresenceRepository extends MongoRepository<UserPresence, String> {
}