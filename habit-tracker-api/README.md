# Habit Tracker API

Spring Boot backend for the Habit Tracker application.

## Tech Stack

- **Spring Boot 3.2** with Java 17
- **Spring Data JPA** for data access
- **H2 Database** (file-based for persistence)
- **Lombok** for boilerplate reduction
- **Bean Validation** for input validation

## Quick Start

### Prerequisites

- Java 17+
- Maven 3.8+

### Run the Application

```bash
cd habit-tracker-api

# Using Maven wrapper (recommended)
./mvnw spring-boot:run

# Or using Maven directly
mvn spring-boot:run
```

The API will start at `http://localhost:8080`

### Build for Production

```bash
./mvnw clean package -DskipTests

# Run the JAR
java -jar target/habit-tracker-api-1.0.0.jar
```

## API Endpoints

### Habits

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/habits` | Get all habits |
| GET | `/api/habits/{id}` | Get habit by ID |
| POST | `/api/habits` | Create a new habit |
| PUT | `/api/habits/{id}` | Update a habit |
| DELETE | `/api/habits/{id}` | Delete a habit |
| PUT | `/api/habits/reorder` | Reorder habits |

### Completions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/completions?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` | Get completions in date range |
| GET | `/api/habits/{habitId}/completions?startDate=...&endDate=...` | Get completions for a habit |
| POST | `/api/completions/toggle` | Toggle completion status |

## Request/Response Examples

### Create Habit

```bash
POST /api/habits
Content-Type: application/json

{
  "name": "Morning Run",
  "icon": "footprints"
}
```

Response:
```json
{
  "id": 1,
  "name": "Morning Run",
  "icon": "footprints",
  "displayOrder": 1,
  "createdAt": "2024-01-15T10:30:00"
}
```

### Toggle Completion

```bash
POST /api/completions/toggle
Content-Type: application/json

{
  "habitId": 1,
  "date": "2024-01-15"
}
```

Response:
```json
{
  "habitId": 1,
  "date": "2024-01-15",
  "completed": true
}
```

### Reorder Habits

```bash
PUT /api/habits/reorder
Content-Type: application/json

{
  "habitIds": [3, 1, 2, 5, 4]
}
```

## H2 Console

Access the H2 database console at: `http://localhost:8080/h2-console`

- **JDBC URL:** `jdbc:h2:file:./data/habitdb`
- **Username:** `sa`
- **Password:** (empty)

## Project Structure

```
habit-tracker-api/
├── src/main/java/com/habittracker/
│   ├── HabitTrackerApplication.java
│   ├── config/
│   │   ├── WebConfig.java
│   │   ├── GlobalExceptionHandler.java
│   │   └── DataInitializer.java
│   ├── controller/
│   │   └── HabitController.java
│   ├── dto/
│   │   ├── HabitDTO.java
│   │   ├── CreateHabitRequest.java
│   │   ├── UpdateHabitRequest.java
│   │   ├── CompletionDTO.java
│   │   ├── ToggleCompletionRequest.java
│   │   └── ReorderHabitsRequest.java
│   ├── entity/
│   │   ├── Habit.java
│   │   └── HabitCompletion.java
│   ├── repository/
│   │   ├── HabitRepository.java
│   │   └── HabitCompletionRepository.java
│   └── service/
│       └── HabitService.java
├── src/main/resources/
│   └── application.yml
└── pom.xml
```

## Data Persistence

Data is stored in `./data/habitdb.mv.db` file. The database persists between restarts.

To reset the database, delete the `data` folder:
```bash
rm -rf data/
```

## CORS Configuration

CORS is configured to allow requests from:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (Alternative dev server)
- `http://127.0.0.1:5173`

Modify `application.yml` to add more origins if needed.
