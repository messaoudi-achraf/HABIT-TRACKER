package com.habittracker.service;

import com.habittracker.dto.*;
import com.habittracker.entity.Habit;
import com.habittracker.entity.HabitCompletion;
import com.habittracker.repository.HabitCompletionRepository;
import com.habittracker.repository.HabitRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class HabitService {

    private final HabitRepository habitRepository;
    private final HabitCompletionRepository completionRepository;

    // ==================== HABIT CRUD ====================

    @Transactional(readOnly = true)
    public List<HabitDTO> getAllHabits() {
        return habitRepository.findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public HabitDTO getHabitById(Long id) {
        return habitRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Habit not found with id: " + id));
    }

    @Transactional
    public HabitDTO createHabit(CreateHabitRequest request) {
        Integer maxOrder = habitRepository.findMaxDisplayOrder();
        
        Habit habit = Habit.builder()
                .name(request.getName())
                .icon(request.getIcon())
                .displayOrder(maxOrder + 1)
                .build();

        Habit saved = habitRepository.save(habit);
        log.info("Created habit: {}", saved.getName());
        return toDTO(saved);
    }

    @Transactional
    public HabitDTO updateHabit(Long id, UpdateHabitRequest request) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Habit not found with id: " + id));

        if (request.getName() != null) {
            habit.setName(request.getName());
        }
        if (request.getIcon() != null) {
            habit.setIcon(request.getIcon());
        }
        if (request.getDisplayOrder() != null) {
            habit.setDisplayOrder(request.getDisplayOrder());
        }

        Habit updated = habitRepository.save(habit);
        log.info("Updated habit: {}", updated.getName());
        return toDTO(updated);
    }

    @Transactional
    public void deleteHabit(Long id) {
        if (!habitRepository.existsById(id)) {
            throw new EntityNotFoundException("Habit not found with id: " + id);
        }
        habitRepository.deleteById(id);
        log.info("Deleted habit with id: {}", id);
    }

    @Transactional
    public List<HabitDTO> reorderHabits(ReorderHabitsRequest request) {
        List<Long> habitIds = request.getHabitIds();
        
        for (int i = 0; i < habitIds.size(); i++) {
            Long habitId = habitIds.get(i);
            Habit habit = habitRepository.findById(habitId)
                    .orElseThrow(() -> new EntityNotFoundException("Habit not found with id: " + habitId));
            habit.setDisplayOrder(i);
            habitRepository.save(habit);
        }

        log.info("Reordered {} habits", habitIds.size());
        return getAllHabits();
    }

    // ==================== COMPLETIONS ====================

    @Transactional(readOnly = true)
    public List<CompletionDTO> getCompletions(LocalDate startDate, LocalDate endDate) {
        return completionRepository.findByDateRange(startDate, endDate)
                .stream()
                .map(this::toCompletionDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<CompletionDTO> getCompletionsByHabit(Long habitId, LocalDate startDate, LocalDate endDate) {
        return completionRepository.findByHabitIdAndDateRange(habitId, startDate, endDate)
                .stream()
                .map(this::toCompletionDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public CompletionDTO toggleCompletion(ToggleCompletionRequest request) {
        Habit habit = habitRepository.findById(request.getHabitId())
                .orElseThrow(() -> new EntityNotFoundException("Habit not found with id: " + request.getHabitId()));

        var existingCompletion = completionRepository.findByHabitIdAndDate(
                request.getHabitId(), request.getDate());

        if (existingCompletion.isPresent()) {
            // Toggle off - delete the completion
            completionRepository.delete(existingCompletion.get());
            log.debug("Removed completion for habit {} on {}", habit.getName(), request.getDate());
            return CompletionDTO.builder()
                    .habitId(request.getHabitId())
                    .date(request.getDate())
                    .completed(false)
                    .build();
        } else {
            // Toggle on - create completion
            HabitCompletion completion = HabitCompletion.builder()
                    .habit(habit)
                    .date(request.getDate())
                    .completed(true)
                    .build();
            completionRepository.save(completion);
            log.debug("Added completion for habit {} on {}", habit.getName(), request.getDate());
            return toCompletionDTO(completion);
        }
    }

    // ==================== MAPPERS ====================

    private HabitDTO toDTO(Habit habit) {
        return HabitDTO.builder()
                .id(habit.getId())
                .name(habit.getName())
                .icon(habit.getIcon())
                .displayOrder(habit.getDisplayOrder())
                .createdAt(habit.getCreatedAt())
                .build();
    }

    private CompletionDTO toCompletionDTO(HabitCompletion completion) {
        return CompletionDTO.builder()
                .habitId(completion.getHabit().getId())
                .date(completion.getDate())
                .completed(completion.getCompleted())
                .build();
    }
}
