package com.habittracker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HabitDTO {
    private Long id;
    private String name;
    private String icon;
    private Integer displayOrder;
    private LocalDateTime createdAt;
}
