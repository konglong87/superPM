---
name: pm-interview-prep
description: |
  PM Interview Preparation — practice product sense, execution, behavioral, and strategy questions
  中文：产品经理求职面试准备，练习产品感、执行、行为与策略类题目。
  触发词：准备产品经理面试、模拟产品经理面试、产品面试题怎么答、练习产品 case、面试自我介绍怎么讲。
  Use when: Preparing for PM job interviews, practicing case studies, or refining interview responses
  Do NOT use when: 设计用户访谈/用户调研方案（用 pm-interview）；改简历（用 pm-resume）；泛泛的职业规划（用 pm-career-coach）
allowed-tools:
  - AskUserQuestion
  - Read
  - Write
  - WebSearch
  - Bash
---

## Preamble (run first)

无需启动时命令。

---

## 写入时边界

只讨论时不写文件，启动检查不创建目录。用户要求保存产物时，先确认当前产品、精确输出路径及已有文件的覆盖/追加选择；确认后**仅在实际 Write 前**创建该输出文件的父目录。完整安装可参见 `skills/_shared/artifact-policy.md`，单独安装本 skill 也按本段执行。

---

## Overview

Covers the 4 main PM interview categories:
1. **Product Sense** — Design a product, improve a feature, identify opportunities
2. **Execution** — Prioritization, trade-offs, stakeholder management
3. **Behavioral** — Leadership, conflict, failure, influence
4. **Strategy** — Market sizing, growth strategy, competitive analysis

---

## Execution Flow

### Step 1: Identify Target

Use AskUserQuestion:

> What type of PM role are you interviewing for?
>
> A) Generalist PM
> B) Technical PM
> C) Growth PM
> D) AI/ML PM
> E) Senior/Director PM
> F) Other (please describe)

### Step 2: Choose Focus Area

Use AskUserQuestion:

> Which area would you like to practice first?
>
> A) Product Sense — Design a product or feature
> B) Execution — Prioritization and trade-offs
> C) Behavioral — Leadership and conflict stories
> D) Strategy — Market sizing and growth
> E) Full mock interview — All areas combined

### Step 3: Practice & Feedback

For each practice area, present a realistic question, evaluate the user's answer, and provide structured feedback using the STAR framework and scoring rubric.

### Step 4: Track Progress

Optionally save interview prep notes to `docs/06-职业发展/面试准备笔记.md`.

### Step 5: Recommended Next Steps

1. /pm-career-coach — Career planning
2. /pm-resume — Resume optimization
3. Practice another interview category
