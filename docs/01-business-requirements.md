# 01: Business Requirements (BRD)

**Project:** Training-centre management platform (a learning rebuild of the Wootlab ATC Digitalization platform)
**Version:** 0.1 (draft)
**Date:** 2026-12-03
**Read next:** [02-technical-requirements.md](02-technical-requirements.md)

---

## How to read this document

This document explains **what** we are building and **why**. It says nothing about how to build it. That is in document 02.

Every statement carries one of these labels:

| Label | Meaning |
|---|---|
| **[Observed]** | Seen in the reference app (see [discovery/reference-app-notes.md](discovery/reference-app-notes.md)). |
| **[Decided]** | Agreed for our rebuild. |
| **[Proposed]** | Our recommendation. Treat it as a requirement unless someone challenges it. |
| **[Open]** | Not decided yet. The doc names who must decide and when. |

> **A note on the reference app.** We are *not* cloning it. It shows us the business problem and what users need. Where it has problems, we fix them (see section 8). We have none of its code or database, so everything we know comes from looking at its screens.

---

## 1. Background: the business problem

A programme runs **free, two-week digital-skills training** at Digital Learning Centres across **22 Nigerian states**. [Observed] Each centre is run by a **facilitator**. The facilitator signs people up, records which sessions they attend, marks them as trained and reports problems with the centre's facilities.

Without a system, this work happens on paper, in spreadsheets and over WhatsApp. That causes problems:

- **No single source of truth.** The same person appears in three spreadsheets, spelled three ways.
- **Totals nobody trusts.** "How many people did we train this month?" has a different answer depending on who you ask.
- **Slow reporting.** Head office waits days for centres to send in their numbers.
- **Facility problems get lost.** A broken router reported in a chat message gets forgotten.
- **Personal data spread everywhere.** Names, phone numbers and ID numbers sit in files anyone can forward.

## 2. Business goals

| # | Goal | How we'll know it's met |
|---|---|---|
| G1 | One trusted record of every beneficiary and every session they attend | Each beneficiary exists once. Each attendance is a dated record linked to a person, a centre and the staff member who recorded it. |
| G2 | Totals that agree everywhere | "Mobilized" and "Trained" mean the same thing on every screen, and the numbers match (see BR-07). |
| G3 | Fast, low-effort data capture for facilitators | A facilitator can register a walk-in beneficiary in under 2 minutes, and record a session for them in under 30 seconds. |
| G4 | Facility problems tracked to resolution | Every complaint has a type, priority, status and date. None get lost. |
| G5 | Personal data handled responsibly | Each user sees only the data their role needs. Contact details are validated. We only collect sensitive data where it is justified. |

**A second goal for this project (learning).** This rebuild also teaches full-stack development. When choosing between a clever shortcut and something we understand, pick what we understand.

## 3. Users and stakeholders

| Role | In scope? | What they need |
|---|---|---|
| **Facilitator** (runs one centre) | **Yes: the only role in this release** [Decided] | Register beneficiaries, record attendance, see their centre's numbers, report facility issues, manage their own profile |
| Programme / state lead | No (later) | See many centres, compare performance, resolve complaints, approve facilitators [Observed indirectly] |
| Admin | No (later) | Manage users, centres and reference data |
| Beneficiary (trainee) | No (later) | Apply online through a public form [Observed] |

**Why only the facilitator?** It's the only role we've seen working in the reference app. Building screens for roles we've never seen means guessing. The data model should still allow for other roles later. For example, every record knows which centre it belongs to.

## 4. Scope

### 4.1 In scope: Release 1 (the facilitator app)

Listed in build order. Each area is described in section 5.

1. **Sign in / sign out.** Simulated. There is no real backend yet.
2. **Beneficiaries.** List, search, register, edit, record attendance, view training history. *(Built first.)*
3. **Dashboard.** Key numbers for the facilitator's centre, with a period filter.
4. **Complaints.** Report a facility issue and see this centre's complaints.
5. **Reports.** Mobilized vs trained, broken down by gender, employment and education, over a date range.
6. **Settings.** View and edit your own basic profile.

### 4.2 Out of scope for Release 1

| Item | Why it's excluded |
|---|---|
| Real backend, database, real login | Release 1 is frontend-first, using a simulated API. The backend comes in a later phase. [Decided] |
| Other roles (lead, admin) | Not observed. Covered later. |
| Public `/apply` self-registration | Belongs to beneficiaries, not facilitators. It also raises an open question about approving applicants. |
| Bulk upload (CSV/Excel) | Worth doing, but it's a big feature on its own (parsing, validation reports). Release 2. |
| Training photo uploads | The reference app sends users to an external drive folder. Doing this properly needs file storage and consent handling. |
| Bank details and NIN in the profile | Highly sensitive. We won't collect them until we have a real backend with proper protection (see section 7). [Proposed] |
| Change password | Has no meaning until real authentication exists. |
| Exports (PDF/Excel) | Not observed. Release 2+. |

## 5. Functional overview (what each area does, in business terms)

The detailed, testable requirements (FR-xx) are in document 02. This section gives the business view only.

### 5.1 Sign in
A facilitator signs in and lands on their dashboard. Everything they see is limited to **their own centre**. Signing out ends the session.

### 5.2 Beneficiaries (first feature)
- See everyone registered at the centre in a searchable list of **15 per page**, with each person's Week 1 and Week 2 attendance. [Observed]
- See summary cards: total mobilized, total trained, gender split, employment split. [Observed]
- **Register** a new beneficiary. The centre and state come from the facilitator automatically; the facilitator never types them. [Observed]
- **Edit** a beneficiary's details.
- **Record attendance** for a session (Week 1 or Week 2) with a date and optional notes.
- **View training history**: every session record, who recorded it and when.
- See each person's **training status** (Mobilized / Trained). See BR-05 and the open decision in section 9.

### 5.3 Dashboard
Shows the centre's Mobilized, Trained (with a male/female split) and Open Complaints counts. The period filter offers Today, This Week, This Month (the default), This Quarter and This Year. There's a quick "Register beneficiary" button. [Observed]

### 5.4 Complaints
- Report a facility issue: pick a type from a fixed list, a priority and a description. [Observed]
- See the centre's complaints, filtered by status, priority and type, with search.
- A facilitator **cannot** change a complaint's status. Another role does that. [Observed]

### 5.5 Reports
Mobilized vs Trained over a chosen date range (default: the last 7 days), broken down by gender, employment category and education level. [Observed]

### 5.6 Settings
View and edit your own name, gender, phone, email and a short bio.

## 6. Business rules

These rules hold no matter how the screens look. Developers: each one should end up enforced in a single place in the code (document 02 says where).

| ID | Rule | Label |
|---|---|---|
| BR-01 | A facilitator can see and change only beneficiaries, attendance and complaints belonging to **their own centre**. | Decided |
| BR-02 | A beneficiary belongs to exactly one centre. A centre belongs to one LGA (Local Government Area), and an LGA belongs to one state. | Observed |
| BR-03 | Registering a beneficiary needs: first name, last name, age, gender, employment category and education level. Middle name and disability status are optional. | Observed |
| BR-04 | A beneficiary needs **at least one way to be contacted**: a valid phone number or a valid email. | Proposed (fixes issue Q2) |
| BR-05 | A beneficiary is **Mobilized** from the moment they are registered. Whether and when they count as **Trained** is an open decision; see section 9. | Open |
| BR-06 | Attendance: at most **one record per beneficiary per programme week** (Week 1, Week 2). The session date can't be in the future. Each record stores who recorded it and when. | Proposed |
| BR-07 | "Mobilized" and "Trained" are calculated by **one shared definition**, used by the dashboard, the beneficiaries page and the reports. Counts for a period use the date of registration (mobilized) or the date training was completed (trained). | Proposed (fixes issue Q5) |
| BR-08 | A complaint has a type, a priority (**Routine / High / Urgent**), a status (**Open / In Progress / Escalated / Resolved**), a description and a creation date. New complaints start as Open. | Observed |
| BR-09 | Facilitators may delete a complaint only while it is **Open**. Once someone else is working on it, it stays. | Proposed |
| BR-10 | Phone numbers are stored in **one standard format** (international: `+234` followed by 10 digits), whichever way the user typed them. | Proposed (fixes issue Q1) |
| BR-11 | Each drop-down option has a fixed internal code that never changes, plus a display label that can change. For example, the code `STUDENT` might be shown as "Student". | Proposed (fixes issue Q3) |
| BR-12 | Possible duplicates (same phone or same email at the same centre) show a warning before saving. | Proposed |

## 7. Data and privacy requirements

The real-world version of this system holds personal data about many people. We practise good habits from day one.

- **P1. Only fictional data.** [Decided] Real names, phone numbers, emails or figures from the reference app never go into this repo, the mock data or screenshots. Use generated, obviously fake data.
- **P2. Collect only what you need.** No bank details or national ID (NIN) in Release 1 (see 4.2).
- **P3. Least privilege.** BR-01 applies everywhere: in the lists, in the summaries and in the "fake API". A facilitator's screens must never receive another centre's data, even data that's hidden on screen.
- **P4. Free-text warning.** Complaint descriptions and notes should tell users not to type personal contact details. [Observed: the reference app had PII in complaint text.]
- **P5. Consent.** When self-registration is added later, it must capture media consent the way the reference app does. [Observed]

## 8. Improvements over the reference app

Taken from the quality issues in the discovery notes, section 10.

| # | Problem we observed | What we do instead |
|---|---|---|
| Q1 | Phone numbers in mixed formats, some the wrong length | Validate and normalise (BR-10) |
| Q2 | Some beneficiaries have no way to be contacted | Require phone or email (BR-04) |
| Q3 | Labels and stored values don't match; a typo in the education options ("MMSc") | Fixed codes plus labels (BR-11); correct the list to "MSc / MBA / M.Ed" |
| Q4 | The complaint form offers a priority ("Low") that the filter doesn't | One shared list of priorities, used by both form and filter |
| Q5 | Totals disagree between pages | One shared definition (BR-07) |
| Q6 | Reports leave out the "Unemployed" category | Reports show every category, including ones with zero people |
| Q7 | Every complaint has the type "Lack of access", even when that's wrong | No preselected type. The user must choose one, with short help text for each |
| Q8 | Sensitive data (NIN, bank) sits in an ordinary profile form | Deferred until it can be protected (P2) |

## 9. Assumptions, constraints and open decisions

**Assumptions**
- A1. One facilitator runs exactly one centre. [Inferred]
- A2. "Week 1" and "Week 2" are the two programme weeks, not calendar weeks. [Inferred]
- A3. The facilitator works on a laptop or desktop. Phone-sized screens should still work, but they aren't the main target. [Proposed]

**Constraints**
- C1. Release 1 is frontend-only and uses a simulated API. Data resets when the page reloads. [Decided]
- C2. Stack: React, TypeScript, Vite, Tailwind with shadcn/ui, TanStack Query. [Decided]
- C3. The developer has about 5 hours a week, so work must come in small, finishable steps.

**Open decisions.** Settle these before building the part listed.

| # | Question | Needed before | Recommendation |
|---|---|---|---|
| D1 | **What makes someone "Trained"?** Attending both weeks? A manual "Mark as trained"? Both? | Beneficiaries: training status | Work it out from attendance (attended Week 1 **and** Week 2), so the number can't drift from the records. Make manual override a later feature, with a required reason. |
| D2 | What is the allowed **age range**? | The register form | Ask the programme. Until then, use 15–65 and keep the range in one constant so it's easy to change. |
| D3 | Can attendance be recorded for Week 2 when there's no Week 1 record? | Recording attendance | Allow it, but show a warning. Real life is messy. |
| D4 | What is "SDS" in the profile? | Settings | Leave it out until someone knows. |
| D5 | Who moves a complaint between statuses? | Later roles | Not needed in Release 1. |

## 10. Glossary

| Term | Meaning |
|---|---|
| **Beneficiary** | A person who signs up for the training |
| **Mobilized** | Registered for the programme |
| **Trained** | Has completed the programme (definition: D1) |
| **Facilitator** | Staff member who runs a centre and records its data |
| **Centre / Site** | A Digital Learning Centre. It has a site code such as `LG0836` |
| **LGA** | Local Government Area, the level between state and centre |
| **Session / Attendance record** | One beneficiary attending one programme week on a given date |
| **Complaint** | A report of a facility problem at a centre (equipment, power, access) |
| **PII** | Personally identifiable information: names, phone numbers, emails, ID numbers |
