# ER Rule-Out — Rapid Adult Differential Diagnosis PWA

A mobile-first, bright-themed **two-pane swipeable ER clinical reference** built for rapid adult rule-out ("horses, no zebras").

## Key Features
- **Two Swipeable Panes**:
  - **Pane 1 (Clinical Input)**: Age, Sex, Pregnancy chance (`No / Yes / Pregnant`), Chief Complaint + duration + complaint-specific red-flag chips, quick-tap Vitals (`BP`, `HR`, `RR`, `Temp °F`, `SpO₂ + O₂`, `HGT mg/dL`) with inline numeric boxes, plus collapsible accordions (`ECG & Rhythms`, `PICCLE / Eyes / Skin`, `Resp & CVS`, `Neuro GCS E-V-M`, `Per Abdomen + 9-Grid`, `PV/PR/PO`, `VBG/ABG + POCUS`, `Comorbs`).
  - **Pane 2 (Rule-Out DDs)**: Dynamically updates on every tap, sorted worst-first (`CRITICAL` -> `URGENT` -> `STANDARD`) and color-coded by likelihood (`High`, `Moderate`, `Low — Rule Out`). Tap any card for summary, immediate stabilization, highlighted findings, red flags, and an interactive workup checklist.
- **10-Bed Manager**: Save up to 10 active beds locally on your phone (`Bed No`, `Age`, `Sex`, clinical data) with quick bed switching and one-tap discharge.
- **Hybrid AI Second Opinion**: Instant offline scoring core + optional online **Gemini (`gemini-4-hydrogen`)** consult via `/api/consult.js`.

---

## Deploying Online (GitHub + Vercel + Google AI Studio)

You do **not** need Node.js installed on your laptop to deploy this.

1. **Google AI Studio (Gemini API Key)**:
   - Sign in at [aistudio.google.com](https://aistudio.google.com/) and create an API key.
   - Keep this key private (never commit it to GitHub).

2. **GitHub**:
   - Create a new repository on GitHub (e.g. `er-ruleout-app`).
   - Push this folder to your repository:
     ```bash
     git init
     git add .
     git commit -m "Initial ER Rule-Out PWA"
     git branch -M main
     git remote add origin https://github.com/<YOUR-USERNAME>/er-ruleout-app.git
     git push -u origin main
     ```

3. **Vercel**:
   - Sign in at [vercel.com](https://vercel.com/) with your GitHub account.
   - Click **Add New -> Project** and import `er-ruleout-app`.
   - In **Environment Variables**, add:
     - Name: `GEMINI_API_KEY`
     - Value: `<paste your Google AI Studio API key>`
   - Click **Deploy**.

4. **Install on Your Phone**:
   - Open your `https://<project>.vercel.app` URL in **Safari (iOS)** -> Share -> **Add to Home Screen**, or **Chrome (Android)** -> **Install App**.
