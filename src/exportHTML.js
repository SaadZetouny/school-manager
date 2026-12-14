import { loadCourseData, loadTraineeData } from './storage.js';
import fs from 'node:fs';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function exportHTML(subcommand, args) {
  if (subcommand !== 'HTML') {
    throw new Error(`Uknown EXPORT sub-command`);
  }
  if (args.length !== 1) {
    throw new Error(`Must provide a file name`);
  }
  const courses = loadCourseData();
  const trainees = loadTraineeData();
  const [fileName] = args;
  let finalHTML = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>School report</title>
    <style>
      :root {
        --ink: #1b2733;
        --muted: #5b6b7a;
        --paper: #f3f6f9;
        --surface: #ffffff;
        --line: #d5dde5;
        --brand: #2457a6;
        --brand-soft: #e3ecf8;
        --warn: #c2680a;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: var(--paper);
        color: var(--ink);
        font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
        line-height: 1.5;
      }

      main {
        max-width: 960px;
        margin: 0 auto;
        padding: 48px 20px 64px;
      }

      h1,
      h2,
      h3 {
        font-family: Charter, 'Iowan Old Style', Georgia, serif;
        line-height: 1.2;
        margin: 0;
      }

      /* ---------- Page header ---------- */
      .page-header {
        border-left: 6px solid var(--brand);
        padding-left: 20px;
        margin-bottom: 48px;
      }

      .page-header h1 {
        font-size: 2.4rem;
      }

      .page-header p {
        margin: 8px 0 0;
        color: var(--muted);
      }

      /* ---------- Sections ---------- */
      section + section {
        margin-top: 56px;
      }

      section > h2 {
        font-size: 1.5rem;
        margin-bottom: 16px;
      }

      .empty {
        padding: 20px;
        border: 1px dashed var(--line);
        border-radius: 6px;
        color: var(--muted);
        background: var(--surface);
      }

      /* ---------- Trainees table ---------- */
      .table-wrap {
        overflow-x: auto;
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 6px;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 420px;
      }

      th,
      td {
        text-align: left;
        padding: 12px 16px;
        border-bottom: 1px solid var(--line);
      }

      th {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--muted);
        background: var(--brand-soft);
      }

      tbody tr:last-child td {
        border-bottom: none;
      }

      td.id {
        font-variant-numeric: tabular-nums;
        color: var(--muted);
        width: 120px;
      }

      /* ---------- Courses ---------- */
      .course {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 6px;
        padding: 20px;
      }

      .course + .course {
        margin-top: 16px;
      }

      .course-head {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        gap: 4px 16px;
      }

      .course-head h3 {
        font-size: 1.2rem;
      }

      .course-meta {
        color: var(--muted);
        font-size: 0.9rem;
      }

      .capacity {
        margin: 16px 0;
      }

      .capacity-label {
        font-size: 0.9rem;
        margin-bottom: 6px;
      }

      .capacity-track {
        height: 8px;
        background: var(--brand-soft);
        border-radius: 4px;
        overflow: hidden;
      }

      .capacity-fill {
        height: 100%;
        background: var(--brand);
      }

      .capacity-fill.full {
        background: var(--warn);
      }

      .participants {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .participants li {
        background: var(--brand-soft);
        border-radius: 999px;
        padding: 4px 12px;
        font-size: 0.9rem;
      }

      .participants li.missing {
        background: transparent;
        border: 1px dashed var(--line);
        color: var(--muted);
      }

      @media (max-width: 520px) {
        .page-header h1 {
          font-size: 1.9rem;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <header class="page-header">
        <h1>School report</h1>
        <p>${courses.length} courses and ${trainees.length} trainees</p>
      </header>

      <section>
      <h2>Trainees</h2>


`;

  if (trainees.length === 0) {
    finalHTML += `<p class="empty">No trainees yet. Add one with the TRAINEE command.</p>
    </section>`;
  } else {
    finalHTML += `<div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">First name</th>
                <th scope="col">Last name</th>
              </tr>
            </thead>
            <tbody>
            `;
    trainees.forEach((trainee) => {
      finalHTML += `<tr>
            <td class="id">${trainee.id}</td>
            <td>${escapeHtml(trainee.firstName)}</td>
            <td>${escapeHtml(trainee.lastName)}</td>
        </tr>
        `;
    });
    finalHTML += `</tbody>
        </table>
        </div>
        </section>`;
  }

  finalHTML += `<section>
        <h2>Courses</h2>`;

  if (courses.length === 0) {
    finalHTML += `<p class="empty">No courses yet. Add one with the COURSE command.</p>
            </section>`;
  } else {
    courses.forEach((course) => {
      finalHTML += `<article class="course">
        <div class="course-head">
        <h3>${escapeHtml(course.name)}</h3>
        <span class="course-meta">ID ${course.id} - Starts ${course.startDate}</span>
        </div>
        
        <div class="capacity">
        <div class="capacity-label">${course.participants.length} of 20 places taken</div>
        <div class="capacity-track">
        <div class="capacity-fill ${course.participants.length === 20 ? 'full' : ''}" style="width:${(course.participants.length / 20) * 100}%"></div>
        </div>
        </div>
        
        <ul class="participants">
        `;
      course.participants.forEach((participant) => {
        const trainee = trainees.find((trainee) => participant === trainee.id);
        finalHTML += `<li>${escapeHtml(trainee.firstName)} ${escapeHtml(trainee.lastName)}</li>
        `;
      });
      finalHTML += `</ul>
      </article>
      `;
    });
  }
  finalHTML += `</section>
  </main>
  </body>
  </html>`;
  fs.writeFileSync(`../${fileName}.html`, finalHTML);
  console.log(`SAVED ${fileName}`);
}
