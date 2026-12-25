import { escapeHtml, parseSkills } from '../utils.js';

export function renderEuropass(data, templateName) {
  const photoHtml = data.photoUrl ? `
    <div class="photo-container" style="display: flex; justify-content: center; margin-bottom: 8mm;">
      <img src="${data.photoUrl}" alt="Profile" style="width: 40mm; height: 40mm; border-radius: 50%; border: 3px solid #fff; object-fit: cover; box-shadow: 0 2px 4px rgba(0,0,0,0.1);" />
    </div>
  ` : '';

  const euroBase = (config) => `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <style>
      @page { size: A4; margin: 0; }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; color: #333; line-height: 1.4; font-size: 9.5pt; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .document-wrapper { width: 210mm; min-height: 297mm; display: flex; flex-direction: column; }
      .top-banner { background-color: ${config.bannerColor}; height: 35mm; padding: 0 15mm; display: flex; align-items: center; }
      .logo { background: ${config.bannerColor}; color: #fff; padding: 4px; font-weight: bold; font-size: 16pt; display: flex; align-items: center; gap: 8px; letter-spacing: 1px; }
      .logo span { color: #facc15; font-size: 24pt; line-height: 1; }
      .main-grid { display: grid; grid-template-columns: ${config.sidebarRight ? '1fr 60mm' : '60mm 1fr'}; min-height: calc(297mm - 35mm); }
      .left-col { background: ${config.sidebarColor}; padding: 10mm; ${config.sidebarRight ? 'order: 2;' : ''} }
      .right-col { padding: 10mm 15mm; ${config.sidebarRight ? 'order: 1;' : ''} }
      .name-block { margin-bottom: 8mm; text-align: ${config.textAlign}; }
      .name-block h1 { margin: 0; font-size: 22pt; color: ${config.accent}; font-weight: normal; }
      .name-block h2 { margin: 2mm 0 0 0; font-size: 12pt; color: #555; font-weight: normal; }
      .contact-block { margin-bottom: 6mm; }
      .contact-item { margin-bottom: 2mm; display: flex; align-items: flex-start; gap: 2mm; }
      .contact-icon { width: 4mm; height: 4mm; background: ${config.accent}; display: inline-block; flex-shrink: 0; border-radius: 50%; }
      .contact-text { color: #444; font-size: 8.5pt; word-break: break-all; }
      .section-heading { color: ${config.accent}; font-size: 14pt; border-bottom: 1px solid ${config.accent}; padding-bottom: 2mm; margin-bottom: 4mm; font-weight: normal; text-transform: uppercase; }
      .summary { margin-bottom: 8mm; }
      .entry { margin-bottom: 6mm; display: grid; grid-template-columns: 30mm 1fr; gap: 4mm; page-break-inside: avoid; }
      .entry-date { color: ${config.accent}; font-weight: bold; font-size: 8.5pt; }
      .entry-main h3 { margin: 0 0 1mm 0; font-size: 11pt; color: #333; }
      .entry-main h4 { margin: 0 0 2mm 0; font-size: 9.5pt; color: #666; font-weight: normal; font-style: italic; }
      .entry-main ul { margin: 0; padding-left: 4mm; }
      .skills-container .skill { display: inline-block; background: ${config.accent}; color: white; padding: 1mm 3mm; border-radius: 3mm; font-size: 8pt; margin: 0 1mm 1mm 0; }
    </style>
  </head>
  <body>
    <div class="document-wrapper">
      ${config.showBanner ? `<div class="top-banner"><div class="logo"><span>★</span> europass</div></div>` : ''}
      <div class="main-grid" style="min-height: ${config.showBanner ? 'calc(297mm - 35mm)' : '297mm'};">
        <div class="left-col">
          ${photoHtml}
          <div class="contact-block">
            <div class="contact-item"><div class="contact-icon"></div><div class="contact-text">${escapeHtml(data.header?.location)}</div></div>
            <div class="contact-item"><div class="contact-icon"></div><div class="contact-text">${escapeHtml(data.header?.phone)}</div></div>
            <div class="contact-item"><div class="contact-icon"></div><div class="contact-text">${escapeHtml(data.header?.email)}</div></div>
            ${data.header?.linkedin ? `<div class="contact-item"><div class="contact-icon"></div><div class="contact-text">${escapeHtml(data.header.linkedin)}</div></div>` : ''}
          </div>
        </div>
        <div class="right-col">
          <div class="name-block">
            <h1>${escapeHtml(data.header?.fullName)}</h1>
            <h2>${escapeHtml(data.header?.title)}</h2>
          </div>
          <div class="section-heading">About Me</div><div class="summary">${escapeHtml(data.summary)}</div>
          <div class="section-heading">Work Experience</div>
          ${(data.experience || []).map(exp => `<div class="entry"><div class="entry-date">${escapeHtml(exp.dates)}</div><div class="entry-main"><h3>${escapeHtml(exp.title)}</h3><h4>${escapeHtml(exp.company)} | ${escapeHtml(exp.location)}</h4><ul>${(exp.bullets || []).map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul></div></div>`).join('')}
          <div class="section-heading">Education</div>
          ${(data.education || []).map(edu => `<div class="entry"><div class="entry-date">${escapeHtml(edu.dates)}</div><div class="entry-main"><h3>${escapeHtml(edu.degree)}</h3><h4>${escapeHtml(edu.institution)} | ${escapeHtml(edu.location)}</h4></div></div>`).join('')}
          <div class="section-heading">Digital Skills</div>
          <div class="skills-container">${parseSkills(data.skills).map(s => `<span class="skill">${escapeHtml(s)}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </body>
  </html>`;

  if (templateName === 'EUROPASS-2') return euroBase({ bannerColor: '#2d3748', sidebarColor: '#edf2f7', accent: '#2d3748', showBanner: true, sidebarRight: true, textAlign: 'right' });
  if (templateName === 'EUROPASS-3') return euroBase({ bannerColor: '#ffffff', sidebarColor: '#f8fafc', accent: '#0f172a', showBanner: false, sidebarRight: false, textAlign: 'left' });
  if (templateName === 'EUROPASS-4') return euroBase({ bannerColor: '#3182ce', sidebarColor: '#ebf8ff', accent: '#3182ce', showBanner: true, sidebarRight: false, textAlign: 'center' });

  // EUROPASS-1 (Default)
  return euroBase({ bannerColor: '#003399', sidebarColor: '#e6f0fa', accent: '#003399', showBanner: true, sidebarRight: false, textAlign: 'left' });
}
