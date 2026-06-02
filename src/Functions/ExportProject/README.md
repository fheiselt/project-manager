# exportProject

Generates and downloads a multi-sheet `.xlsx` workbook for a project using [SheetJS](https://sheetjs.com/).

## Signature

```ts
exportProject(project: Project): void
```

Triggers an immediate browser download — no return value.

## Workbook structure

| Sheet | Contents |
|---|---|
| **Summary** | Project name, one row per group (name, multiplier, total), overall project total |
| **\<Group name\>** | Group name, multiplier, full expense table (description, count, unit cost, item multiplier, line total), group total |

Each group gets its own sheet. Sheet names are truncated to 31 characters and sanitised to remove characters that Excel forbids (`\ / * ? [ ] :`). Duplicate names get a numeric suffix (`Group 2`, `Group 3`, …).

## Line total formula

```
count × cost × itemMultiplier × groupMultiplier
```

## Column widths

| Column | Width (chars) |
|---|---|
| Description | 28 |
| Count | 8 |
| Unit Cost | 10 |
| Item Mult. | 10 |
| Line Total | 12 |

## Usage

```js
import { exportProject } from './ExportProject';

// Called from a button click handler
exportProject(project);
```

## File name

```
<project name with special chars removed>.xlsx
```

## Dependencies

- `xlsx` (SheetJS) — listed in `dependencies` in `package.json`.
