# 🏃 SkippingLearner

A probabilistic simulation of learning behavior that models the tug-of-war between **motivation** and **fatigue**.

## 📝 Overview

`SkippingLearner` is a JavaScript class that simulates a "learner" attempting to reach a specific goal. Every step toward the goal is a gamble: the learner might stay focused or quit based on a dynamic `distraction_rate`. 

This project explores how small changes in initial focus, motivation boosts, and fatigue penalties affect the likelihood of long-term success.

## 🚀 Key Features

*   **Dynamic Focus:** Successful progress rewards the learner with a "Motivation Boost," reducing the chance of quitting.
*   **Fatigue System:** Each new session increases the distraction rate, simulating the cumulative effect of tiredness.
*   **Detailed Analytics:** Uses `console.table` to display session-by-session breakdowns of scores, focus levels, and completion status.
*   **Private State:** Encapsulates the global high score and target goals using private class fields (`#`).

## 🛠️ Usage

### Installation
Simply copy the `SkippingLearner` class into your JavaScript project or run it directly in a Node.js environment or Browser console.

### Basic Example
```javascript
const learner = new SkippingLearner(
    0.3,  // Initial distraction rate (30%)
    5,    // Number of attempts
    0.05, // Motivation boost per step
    0.1,  // Fatigue penalty per session
    100   // Steps to reach the goal
);

learner.startLearning();
```

## ⚙️ Parameters


| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `distraction_rate` | `float` | `0.5` | The starting probability (0-1) of quitting. |
| `attempts` | `int` | `5` | How many sessions the learner will try. |
| `motivation_boost` | `float` | `0.04` | Amount subtracted from distraction for every successful step. |
| `fatigue_penalty` | `float` | `0.1` | Amount added to distraction after each attempt. |
| `goal` | `int` | `20` | Steps required to complete a session. |

## 📊 Analytics Output

After running `startLearning()`, the console will display a report similar to this (more formatted in the terminal as it uses console.table()):
```text
--- 📊 DETAILED LEARNING ANALYTICS ---
┌─────────┬─────────┬───────┬────────┬─────────────┬───────────┬──────────────┐
│ (index) │ Attempt │ Score │ Goal % │ Start Focus │ End Focus │    Status    │
├─────────┼─────────┼───────┼────────┼─────────────┼───────────┼──────────────┤
│    0    │    1    │  100  │ '100%' │    '60%'    │  '100%'   │ '🏆 Completed'│
│    1    │    2    │  12   │ '12%'  │    '50%'    │   '55%'   │ '❌ Quit Early'│
└─────────┴─────────┴───────┴────────┴─────────────┴───────────┴──────────────┘

⭐ GLOBAL HIGH SCORE: 100 / 100
📈 OVERALL SUCCESS: 1 attempts completed.
```

## 📜 License
This project is open-source and free to use for educational purposes.
