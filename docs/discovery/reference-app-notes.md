# Reference App: Discovery Notes

**Source:** read-only exploration of the live Wootlab ATC Digitalization platform on 2026-12-02, using **one account** (a site-level user, probably a facilitator).
**Privacy:** no real names, contacts or record contents are written here, only structure. Figures are left out on purpose.

Labels:
- **[V] Verified:** seen in the UI.
- **[I] Inferred:** a reasonable guess that needs confirming.
- **[?] Open question.**

---

## 1. Programme overview

- [V] The public page describes it as free digital-skills training at "ATC Digitalisation Centres", in a **two-week programme**.
- [V] Centres exist in **22 Nigerian states** (from the Apply form's state list).
- [I] "Week 1" and "Week 2" are the two programme weeks, not calendar weeks. In one record the two sessions were a day apart.

## 2. Pages (URLs)

| Page | URL | Login needed |
|---|---|---|
| Sign in | `/` | no |
| Forgot password | `/forgot-password` | no |
| Public application | `/apply/` | no |
| Dashboard | `/dashboard/` | yes |
| Beneficiaries | `/dashboard/beneficiary/` | yes |
| Reports ("Analytics Dashboard") | `/dashboard/reports/` | yes |
| Complaints | `/dashboard/complaints/` | yes |
| Settings (own profile) | `/dashboard/settings/` | yes |

- [V] The login session is **per browser tab**: a new tab is logged out. [I] The token is probably stored in sessionStorage.

## 3. Roles

- [V] Seen: one account, scoped to **one State and one Site ID**. The dashboard says "under your supervision".
- [V] A complaint's text mentions a facilitator email that "has not been approved".
- [I] This account is a **facilitator**. Facilitator accounts need **approval** by a higher role.
- [I] Higher roles (admin, state or programme lead) probably exist. They would see many sites, resolve complaints, and approve facilitators. **Not visible to us.**
- [?] Who sets a complaint's status (In Progress / Escalated / Resolved)? Who can delete beneficiaries?

## 4. Dashboard

- [V] KPI cards: Mobilized Beneficiaries, Beneficiaries Trained (male/female split), Open Complaints.
- [V] Period filter: Today, This Week, This Month (default), This Quarter, This Year.
- [V] Header shows the user's State and Site ID. A quick **Register** action is available.
- [V] There's a funnel icon whose contents weren't seen.

## 5. Beneficiaries

**Summary cards [V]:** Total Mobilized, Trained, Gender Distribution, Employment Category.

**List [V]:**
- Search box. Checkbox on each row ([I] bulk actions, but none visible).
- Columns: Name, Email, Phone, State, Site ID, Week 1, Week 2, Actions.
- Server-style pagination, **15 per page**, "Page X of N".
- Row actions: **Mark as trained**, **Training History**, **Edit**.

**Training History (per beneficiary) [V]:**
- Overall status (e.g. "Trained"), Total Sessions, Weeks Attended.
- Each session record has: week label, date, **centre** (name + site code), **Recorded By** (a staff user), notes, and a timestamp for when it was recorded.
- [I] Attendance is a separate record per beneficiary per session, linked to a centre and the staff member who recorded it. This is the core training-data entity.

**Add Beneficiary, Manual Entry [V]:**

| Field | Required | Notes |
|---|---|---|
| First name | yes | |
| Middle name | no | |
| Last name | yes | |
| Phone | no | placeholder `+234…` |
| Email | no | |
| Age (years) | yes | a number, not a date of birth |
| Gender | yes | Male / Female |
| Employment category | yes | Student, Entrepreneur, Unemployed, Working Professional |
| Living with disability | no | Yes / No |
| Education level | yes | SSCE/WAEC/NECO, ND/HND, BSc/BA/B.Ed, "MMSc"/MBA/M.Ed (sic), PhD, None of the above |

- [V] The form has **no state or centre field**. [I] These are taken from the logged-in user's site.

**Add Beneficiary, Bulk Upload [V]:** Excel or CSV upload, plus a downloadable sample template (`/beni.csv`, not downloaded).

**Upload Training Photos [V]:** an external **Google Drive folder link**, not a feature built into the app.

## 6. Public application (`/apply/`) [V]

- Same personal, education and employment fields as Add Beneficiary.
- **Location:** State, then **LGA** (Local Government Area), then **Centre**. These are cascading selects.
- A required **Media Consent** checkbox covering photos, video and likeness.
- [I] Self-registration produces "mobilized" beneficiaries attached to a centre.
- [?] Is there a review or approval step for self-applicants?

## 7. Reports ("Analytics Dashboard") [V]

- A Start date to End date filter. It defaults to the last 7 days.
- Breakdowns of **Mobilized vs Trained** by Gender, Employment Status and Education Level, shown as progress bars.
- No export, chart download or "submit report" action was visible.

## 8. Complaints [V]

- Subtitle: "Report and track facility complaints". So this is about **centre facilities**, not complaints from beneficiaries.
- Filters: search, **Status** (Open, In Progress, Escalated, Resolved), **Priority** (Routine, High, Urgent), **Type**.
- Columns: ID (site code + state), Title (type), Priority, Status, Date, Actions.
- Row actions for this account: **Share**, **Delete**. There's no "update status" option. [I] Status changes belong to another role.
- **Report Issue form:** Complaint Type (14 options: faulty computers, lack of access, no data credited, new SIM required, faulty keyboards, router, no power, ACs, fans, extension boxes, sockets, bulbs, roof, other), Priority, and Description (required).

## 9. Settings (own profile) [V]

- Personal: first, middle and last name, gender, email, phone, bio.
- **Payment and identity:** account number, sort code, bank, **NIN** (national ID number).
- **Centre equipment:** router number, assigned centre SIM card.
- **"SDS Contact":** a contact name and phone. [?] What is SDS? Possibly a supervisor or support role.
- Change password: current, new and confirm.
- [I] Facilitators are **paid** (bank details) and are responsible for centre equipment.

## 10. Observed quality issues (what not to copy)

- [V] Phone numbers appear in mixed formats (`080…`, `+234…`), and at least one has the wrong length. There's no normalisation or validation.
- [V] Email and phone are both optional, so some beneficiaries have no way to be contacted.
- [V] Option labels and stored values don't match (label "Student", value "Students"). There's a typo in the education options ("MMSc").
- [V] Complaint priority in the form includes "Low", but the filter offers Routine, High and Urgent.
- [V] Existing complaints all have the type "Lack of access" even when the description says faulty computers or a lock battery. [I] Users pick the wrong category, or the default is misleading.
- [V/I] The numbers don't agree across pages. The dashboard and Beneficiaries page say *all* mobilized are trained. Reports shows far fewer trained, and shows mobilized totals that don't seem to change with the date filter. [?] Are the definitions inconsistent?
- [V] Reports omit "Unemployed", which the form offers.
- [I] Highly sensitive data (NIN, bank details) sits in an ordinary profile form. Access control, encryption and audit need care.
- [V] Training photos live in a public-link Drive folder, outside the app's access control.
- [V] A complaint description contains a personal email. Free-text fields collect PII.

## 11. First sketch of the main entities [I]

Not a final schema. It's a starting point for our own data-modelling lesson.

- **State** → **LGA** → **Centre** (site code such as `LG0836`, address, equipment)
- **User / Staff** (role: facilitator, plus higher roles; assigned to a centre; approval status; payment and identity details)
- **Beneficiary** (personal and demographic data, belongs to a centre, media consent, source: self-applied / manual / bulk)
- **AttendanceRecord / TrainingSession** (beneficiary, week number, date, centre, recorded by staff, notes)
- **Training status** (mobilized → trained). [?] Is it stored, or derived from attendance?
- **Complaint** (centre, reporter, type, priority, status, description, dates)

## 12. Open questions

1. What roles exist above facilitator, and what can each see and do?
2. What exactly makes someone "trained": attending both weeks, or a manual "Mark as trained"?
3. How do self-applications become enrolled beneficiaries?
4. What is "SDS"?
5. What is the complaint lifecycle, and who moves it between statuses?
6. Are facilitators paid per beneficiary trained? This would explain the bank details and the trained counts.
