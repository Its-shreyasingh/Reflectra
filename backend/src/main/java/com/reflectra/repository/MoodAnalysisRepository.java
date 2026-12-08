package com.reflectra.repository;

import com.reflectra.domain.MoodAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface MoodAnalysisRepository extends JpaRepository<MoodAnalysis, UUID> {
    Optional<MoodAnalysis> findByEntryId(UUID entryId);
    List<MoodAnalysis> findByEntryUserId(UUID userId);
}
