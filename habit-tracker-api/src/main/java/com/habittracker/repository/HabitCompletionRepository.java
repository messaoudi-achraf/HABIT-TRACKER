package com.habittracker.repository;

import com.habittracker.entity.HabitCompletion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface HabitCompletionRepository extends JpaRepository<HabitCompletion, Long> {

    Optional<HabitCompletion> findByHabitIdAndDate(Long habitId, LocalDate date);

    List<HabitCompletion> findByHabitId(Long habitId);

    @Query("SELECT hc FROM HabitCompletion hc WHERE hc.date BETWEEN :startDate AND :endDate")
    List<HabitCompletion> findByDateRange(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    @Query("SELECT hc FROM HabitCompletion hc WHERE hc.habit.id = :habitId AND hc.date BETWEEN :startDate AND :endDate")
    List<HabitCompletion> findByHabitIdAndDateRange(
            @Param("habitId") Long habitId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    void deleteByHabitId(Long habitId);
}
