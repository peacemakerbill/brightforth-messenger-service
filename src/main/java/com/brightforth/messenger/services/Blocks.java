package com.brightforth.messenger.services;

import com.brightforth.messenger.models.Chat;
import com.brightforth.messenger.models.enums.ChatType;
import com.brightforth.messenger.exceptions.HttpStatusException;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import org.bson.Document;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Component;

/** Who has blocked whom. A block works in both directions: neither person can reach the other. */
@Component
public class Blocks {
    public static final String COLLECTION = "hub_blocks";
    private final MongoTemplate mongo;

    public Blocks(MongoTemplate mongo) {
        this.mongo = mongo;
    }

    public boolean between(String a, String b) {
        if (a == null || b == null || a.equals(b)) return false;
        return mongo.exists(Query.query(new Criteria().orOperator(
                Criteria.where("blockerId").is(a).and("blockedId").is(b),
                Criteria.where("blockerId").is(b).and("blockedId").is(a))), COLLECTION);
    }

    /** The message is the same whichever of the two did the blocking, so it gives nothing away. */
    public void check(String me, String other) {
        if (between(me, other)) throw HttpStatusException.forbidden("You cannot contact this person");
    }

    public void checkChat(Chat chat, String me) {
        if (chat == null || chat.getChatType() != ChatType.PRIVATE) return;
        for (String id : chat.getParticipantIds()) check(me, id);
    }

    public void checkAll(Collection<String> members, String me) {
        for (String id : members) check(me, id);
    }

    public void add(String me, String other) {
        mongo.upsert(Query.query(Criteria.where("blockerId").is(me).and("blockedId").is(other)),
                new Update().setOnInsert("createdAt", new Date()), COLLECTION);
    }

    public void remove(String me, String other) {
        mongo.remove(Query.query(Criteria.where("blockerId").is(me).and("blockedId").is(other)), COLLECTION);
    }

    public List<String> of(String me) {
        return mongo.find(Query.query(Criteria.where("blockerId").is(me)), Document.class, COLLECTION)
                .stream().map(d -> d.getString("blockedId")).toList();
    }
}
