package com.habittracker.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ToggleCompletionRequest {

    @NotNull(message = "Habit ID is required")
    private Long habitId;

    @NotNull(message = "Date is required")
    private LocalDate date;
}
