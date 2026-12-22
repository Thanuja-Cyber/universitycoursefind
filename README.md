# UniFind — Vercel edition

## Deploy once

1. Extract the ZIP. Put the files and folders directly in your GitHub repository. Keep index.html, vercel.json and requirements.txt in the root, alongside api/ and lib/. Replace the old site files together.
2. Import that repository in Vercel or push to your existing connected production branch. Use Framework Preset Other, root directory ./ and leave Build Command and Output Directory overrides off. Use the default Python runtime. No API key, external database or manual annual deployment is needed for compatible UGC releases.
3. After deploying, visit /api/updates on your deployment. Look for checked, bookYear, year and complete. A null courses value with year 2025 means the exact official table is already bundled. Visit the homepage and check the status beside Cut-off year. The production Cron Jobs panel should show /api/updates at 00:30 UTC daily.
4. Static file hosting alone provides saved searches only. Automatic checks require the Python function. To test locally use Vercel CLI with vercel dev.

## Updates

The active tab requests a check on load, when visible again and every 15 minutes. CDN and function caches reduce repeated requests. The daily production cron also requests the endpoint without visitors. It does not write to your repository. A publication can take time to become visible. There is no instant notification from UGC.

The official English admissions pages and annual PDF paths are checked separately. The table's printed year controls scores, even inside a newer handbook. For the same year a standalone cut-off table takes precedence. Saved editions are 2024/25 and 2025/26. Latest downloaded data is stored locally in each browser. Clearing storage removes that copy. There is no persistent server database.

A score match is a guide. Check the latest subject, language, grade and practical test requirements. Stream groupings come from lib/catalog.json. Unrecognized courses are excluded until their subject rules are verified. Add the exact canonical course name and a new unique ID to subjects.js and define its subjectMatch rule or explicitly add it to shared. The 2025/26 rules apply across cut-off years. Annual PDF updates refresh scores and handbook links only. Review new courses and changes in eligibility against the handbook before adding stream codes (M Maths, B Bio, C Commerce, T Tech, A Arts). No index number or score is sent to the updater.

If the UGC link structure, PDF format or district layout changes, check function logs and revise api/updates.py or lib/parse.py. Partial updates or failed checks can leave older scores visible. Confirm the displayed year and official links. Vercel hosting and execution limits apply.

## Sources

https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf

https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf

https://www.ugc.ac.lk/downloads/admissions/cutoff_2025/COP_2024_2025-ENGLISH_Final.pdf

## Subject filtering and university marks

Choose the stream first, then three distinct subjects in any order. The results distinguish stream and subject matches from options that accept any three A/L subjects. Neither group verifies grades, O/L results, aptitude tests or medium of study. The margin compares the entered Z-score to the displayed historical threshold.

Keep logos/ in the deployed root. See logos/SOURCES.txt for attribution. Some campuses use their parent mark. The University of Ruhuna image is the small official Faculty of Science favicon. UniFind is independent and unaffiliated.
