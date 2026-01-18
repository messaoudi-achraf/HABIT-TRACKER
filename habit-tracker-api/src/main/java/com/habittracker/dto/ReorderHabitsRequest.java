package com.habittracker.dto;

import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReorderHabitsRequest {

    @NotEmpty(message = "Habit IDs list cannot be empty")
    private List<Long> habitIds;
}
