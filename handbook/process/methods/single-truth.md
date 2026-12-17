---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-21, 2026-11-30]
---

# Single truth

**Use it when:** building or publishing any report, hub or page; when a design value changes; when pictures or documents disagree.
**Result you get:** every picture and number traceably drawn from the current design.

Skill: [single-truth](../../../skills/single-truth/SKILL.md).

## Steps

1. Keep **one current truth** (geometry + parameters + decisions) with a version number.
2. Every picture, number and document **states the truth version** it was drawn from.
3. At a new version, **regenerate every picture from the truth or remove it.** Never reuse an older picture "just to explain the idea".
4. Before publishing, run a **consistency pass across pictures and documents** (same shape, counts, dimensions), not only numbers against stored data. Give the critic that scope explicitly.
5. When a decision changes, update the ledger and every document stating the old value in the same session, or mark the document superseded at its top.
6. When the design moves on, replace its pages in the same stretch of work.
7. **Views are disposable:** data lives in a store (one row per run: id, date, question, inputs, headline outputs, status current/superseded/bad setup); pages are regenerated from it and thrown away.
8. READMEs start with one screen of current state; the log goes to an archive folder.
9. After a sync failure, nothing counts as validated until the owner has walked that stage again; do the audit yourself before asking questions.

## Why

A hub was assembled from pictures drawn on five different days by different geometry modules and never compared; the critic checked numbers only, version chips said when a block was edited, not which geometry it showed. The owner called it "a complete process failure".
