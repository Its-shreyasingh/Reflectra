package com.reflectra.repository;

import com.reflectra.domain.JournalEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, UUID> {
    List<JournalEntry> findByUserIdOrderByCreatedAtDesc(UUID userId);
    List<JournalEntry> findByUserIdAndCreatedAtAfterOrderByCreatedAtDesc(UUID userId, Instant after);
    Optional<JournalEntry> findByIdAndUserId(UUID id, UUID userId);
    long countByUserId(UUID userId);
    long countByUserIdAndCreatedAtAfter(UUID userId, Instant after);
}
