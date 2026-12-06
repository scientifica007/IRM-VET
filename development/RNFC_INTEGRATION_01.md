# D-024 — RNFC structural integration / Web v0.2.0
2026-12-06. User approved reprioritization of v0.2.x after providing the RNFC Digital Archivist archive. Baseline 07fd2cb0db14367a74d6a06143b00b9736ee0f35; CI 47595508176 and Pages 47595507478 SUCCESS. Read-only source archive. Four full JSON files inspected locally: exact SHA-256 and record counts below; exact six codes and RNFC IDs each occur once in complete specialites.json; each sector/domain/subdomain identifier occurs once in the relevant full file and its parent context matches. Source strings preserved, including spacing and punctuation. Previous secondary evidence retained separately. No live platform verification; no legal force or cohort applicability inferred. 12 named bilingual PDF exports located in archive; full content validation deferred (IAA0713 first pages reviewed previously, not full card verification). No private Drive IDs, file copies, or archive credentials in public repository. Only six metadata projections; no block/competency descriptions or objective text imported. Aggregate counts for blocks/competencies are reported by RNFC-004/005, not independently recounted. RNFC-007A summary 2026-12-06T01:27:40Z: 4080/4116 VERIFIED, 25 PENDING, 5 FAILED, 6 REVIEW_REQUIRED, complete=false. 148 specialties without competencies, 1 conflicting specialty ID group, 2 conflicting block ID groups, 32 conflicting competency ID groups; 4098 competency IDs without declared document link, 4972 candidates. Do not equate archive verification with content/legal validation.

## Source fingerprints
- secteurs.json: 16 records; SHA-256 8fa99b11b318098705cbc694c79192c52507e32996953a76aeb0e256246d849c
- domaines.json: 112 records; SHA-256 0f2f0c9d2d3fccc2c1b3793bff9fde0c8bfcb31822be89be84eb2f94bfe09fb2
- sdomaines.json: 394 records; SHA-256 839aa7b210fcc32ed389a53a4017fdab79522b84325734ed863a2f723416429c
- specialites.json: 796 records; SHA-256 7380183fe9c4252ba901f93e7fe75ae7637c9fa8886db41c586d4b3e03f9de8b

## Identity mapping
- IAA0713 → C/C15/C1503/C150368
- INT0703 → L/L18/L1805/L180520
- BTP0720 → F/F11/F1102/F110251
- TAG0717 → L/L15/L1503/L150317
- TAG0714 → L/L12/L1206/L120620
- ELE0714 → C/C26/C2602/C260277

## Roadmap
v0.2.1 full bilingual card verification; v0.2.2 general training objectives; v0.2.3 blocks and competencies; v0.2.4 RNFC/program comparison; v0.2.5 objective/competency/module alignment; v0.2.6 return to institutional/legal depth. No automatic competency/module mapping, scoring, D6 or real assessment. Tests and deployment pending at commit.
