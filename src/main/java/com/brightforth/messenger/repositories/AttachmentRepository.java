package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.Attachment;
import com.brightforth.messenger.models.enums.AttachmentStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface AttachmentRepository extends MongoRepository<Attachment, String> {

    List<Attachment> findTop200ByStatusAndCreatedAtBefore(AttachmentStatus status, LocalDateTime before);
}
