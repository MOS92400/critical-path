# Critical path calculator

[![tests](https://github.com/MOS92400/critical-path/actions/workflows/tests.yml/badge.svg)](https://github.com/MOS92400/critical-path/actions/workflows/tests.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Type your project tasks and get the project length, the critical path and the slack of each task. It runs in the browser, in English or French.

Try it: https://mos92400.github.io/critical-path/

## Input

One task per line: name, duration, then the tasks that come before it.

```
A, 3
B, 4, A
C, 2, A
D, 5, B
E, 6, C
F, 2, D E
```

This project takes 14 days if the durations are in days, and the critical path is A, B, D, F.

For PERT, write three times instead of one: `B, 2/5/14, A`. The page uses (a + 4m + b) / 6 for the expected time and ((b - a) / 6)² for the variance.

## Output

- ES, EF, LS, LF and slack for each task
- Every critical path when several are tied (up to 50)
- A bar chart of the schedule, with critical tasks in red
- A message when the tasks form a loop or name a task that doesn't exist

Project time starts at 0, so a 3-day first task has ES = 0 and EF = 3. Some courses start at 1.

## Tests

With Node.js 20 or later, run `node --test`.

## License

MIT, see `LICENSE`.

## About this project

Part of a set of open projects covering one university subject each, listed at
[subjects explained](https://github.com/MOS92400/subjects-explained). Field: Project management.

**Keywords:** project management, critical path method, CPM, PERT, float, slack, Gantt, scheduling, network diagram.

## License

MIT. See [LICENSE](LICENSE).
