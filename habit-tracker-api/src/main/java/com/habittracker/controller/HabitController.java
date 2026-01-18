package com.habittracker.controller;

import com.habittracker.dto.*;
import com.habittracker.service.HabitService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"})
public class HabitController {

    private final HabitService habitService;

    // ==================== HABITS ====================

    @GetMapping("/habits")
    public ResponseEntity<List<HabitDTO>> getAllHabits() {
        return ResponseEntity.ok(habitService.getAllHabits());
    }

    @GetMapping("/habits/{id}")
    public ResponseEntity<HabitDTO> getHabitById(@PathVariable Long id) {
        return ResponseEntity.ok(habitService.getHabitById(id));
    }

    @PostMapping("/habits")
    public ResponseEntity<HabitDTO> createHabit(@Valid @RequestBody CreateHabitRequest request) {
        HabitDTO created = habitService.createHabit(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/habits/{id}")
    public ResponseEntity<HabitDTO> updateHabit(
            @PathVariable Long id,
            @Valid @RequestBody UpdateHabitRequest request) {
        return ResponseEntity.ok(habitService.updateHabit(id, request));
    }

    @DeleteMapping("/habits/{id}")
    public ResponseEntity<Void> deleteHabit(@PathVariable Long id) {
        habitService.deleteHabit(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/habits/reorder")
    public ResponseEntity<List<HabitDTO>> reorderHabits(@Valid @RequestBody ReorderHabitsRequest request) {
        return ResponseEntity.ok(habitService.reorderHabits(request));
    }

    // ==================== COMPLETIONS ====================

    @GetMapping("/completions")
    public ResponseEntity<List<CompletionDTO>> getCompletions(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(habitService.getCompletions(startDate, endDate));
    }

    @GetMapping("/habits/{habitId}/completions")
    public ResponseEntity<List<CompletionDTO>> getCompletionsByHabit(
            @PathVariable Long habitId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(habitService.getCompletionsByHabit(habitId, startDate, endDate));
    }

    @PostMapping("/completions/toggle")
    public ResponseEntity<CompletionDTO> toggleCompletion(@Valid @RequestBody ToggleCompletionRequest request) {
        return ResponseEntity.ok(habitService.toggleCompletion(request));
    }
}
