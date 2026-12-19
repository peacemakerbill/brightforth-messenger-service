package com.brightforth.messenger.repositories;

import com.brightforth.messenger.models.Call;
import com.brightforth.messenger.models.enums.CallStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface CallRepository extends MongoRepository<Call, String> {

    Optional<Call> findByRoomName(String roomName);

    Optional<Call> findByLinkCode(String linkCode);

    /** The call running in a chat right now, if any. */
    Optional<Call> findFirstByChatIdAndStatusInOrderByCreatedAtDesc(String chatId, Collection<CallStatus> statuses);

    List<Call> findByStatusIn(Collection<CallStatus> statuses);

    /** Calls that still have this person in them or ringing for them. */
    @Query("{'status': {$in: ?1}, 'participants': {$elemMatch: {'userId': ?0, 'state': {$in: ['JOINED', 'INVITED']}}}}")
    List<Call> findOpenCallsOf(String userId, Collection<CallStatus> statuses);

    /** Their history, newest first. Pass the page size in the Pageable (unsorted; the sort is fixed here). */
    @Query(value = "{'participants.userId': ?0, 'hiddenFor': {$ne: ?0}, 'status': {$nin: ['WAITING']}, 'createdAt': {$lt: ?1}}",
            sort = "{'createdAt': -1}")
    List<Call> findHistory(String userId, LocalDateTime before, Pageable pageable);

    /** The call links a person made and has not deleted, newest first. */
    @Query(value = "{'kind': 'LINK', 'initiatorId': ?0, 'linkDeleted': {$ne: true}}", sort = "{'createdAt': -1}")
    List<Call> findLinksOf(String initiatorId, Pageable pageable);
}
