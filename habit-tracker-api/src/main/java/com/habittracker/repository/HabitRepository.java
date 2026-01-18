package com.habittracker.repository;

import com.habittracker.entity.Habit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HabitRepository extends JpaRepository<Habit, Long> {

    List<Habit> findAllByOrderByDisplayOrderAsc();

    @Query("SELECT COALESCE(MAX(h.displayOrder), 0) FROM Habit h")
    Integer findMaxDisplayOrder();
}
