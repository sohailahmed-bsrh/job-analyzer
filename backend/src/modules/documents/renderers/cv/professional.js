import { escapeHtml, parseSkills } from '../utils.js';

export function renderProfessional(data, templateName) {
  const photoHtml = data.photoUrl ? `<div style="display:flex;justify-content:center;margin-bottom:8mm;"><img src="${data.photoUrl}" style="width:40mm;height:40mm;border-radius:50%;object-fit:cover;border:4px solid white;box-shadow:0 4px 6px rgba(0,0,0,0.1);" /></div>` : '';

  const proBase = (config) => `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <style>
      @page { size: A4; margin: 0; }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; line-height: 1.5; font-size: 9.5pt; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .document-wrapper { width: 210mm; min-height: 297mm; display: flex; flex-direction: ${config.layout === 'top-nav' ? 'column' : 'row'}; }
      
      .sidebar { background: ${config.sidebarBg}; color: ${config.sidebarText}; padding: 15mm 10mm; width: ${config.layout === 'top-nav' ? '100%' : config.sidebarWidth}; }
      .main-content { padding: 15mm; background: white; flex: 1; overflow: hidden; }
      
      .name-block { margin-bottom: 10mm; text-align: ${config.textAlign}; }
      .name-block h1 { margin: 0; font-size: 28pt; color: ${config.accent}; font-weight: 800; text-transform: uppercase; line-height: 1.1; }
      .name-block h2 { margin: 2mm 0 0 0; font-size: 14pt; color: #4a5568; font-weight: 500; }
      
      .section-heading { color: ${config.accent}; font-size: 14pt; font-weight: 700; border-bottom: 2px solid ${config.accentLight}; padding-bottom: 2mm; margin-bottom: 4mm; }
      .sidebar-heading { color: ${config.sidebarText}; font-size: 13pt; border-bottom: 2px solid ${config.sidebarAccent}; padding-bottom: 2mm; margin-bottom: 4mm; font-weight: 600; }
      
      .contact-item { margin-bottom: 3mm; display: flex; flex-direction: column; }
      .contact-label { font-size: 8pt; font-weight: bold; color: ${config.sidebarAccent}; margin-bottom: 1mm; text-transform: uppercase; }
      
      .skills-list { display: flex; flex-direction: column; gap: 2mm; }
      .skill-item { font-size: 8.5pt; display: flex; align-items: center; }
      .skill-item::before { content: "•"; color: ${config.sidebarAccent}; margin-right: 2mm; font-size: 14pt; line-height: 1; }
      
      .entry { margin-bottom: 6mm; page-break-inside: avoid; }
      .entry-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 1mm; }
      .entry-title { font-weight: 700; font-size: 11pt; color: #1a202c; }
      .entry-dates { font-weight: 600; font-size: 9pt; color: ${config.accent}; }
      .entry-subtitle { font-style: italic; color: #718096; margin-bottom: 2mm; font-size: 9.5pt; }
      .entry-bullets { margin: 0; padding-left: 5mm; }
      .entry-bullets li { margin-bottom: 1mm; color: #2d3748; }
    </style>
  </head>
  <body>
    <div class="document-wrapper">
      ${config.layout === 'right-sidebar' ? '' : `
      <div class="sidebar">
        ${photoHtml}
        <div class="name-block" style="display: ${config.nameInSidebar ? 'block' : 'none'};">
          <h1 style="color: ${config.sidebarText}">${escapeHtml(data.header?.fullName)}</h1>
          <h2 style="color: ${config.sidebarAccent}">${escapeHtml(data.header?.title)}</h2>
        </div>
        <div class="sidebar-heading">Contact</div>
        <div class="contact-item"><span class="contact-label">Location</span><span>${escapeHtml(data.header?.location)}</span></div>
        <div class="contact-item"><span class="contact-label">Phone</span><span>${escapeHtml(data.header?.phone)}</span></div>
        <div class="contact-item"><span class="contact-label">Email</span><span>${escapeHtml(data.header?.email)}</span></div>
        ${data.header?.linkedin ? `<div class="contact-item"><span class="contact-label">LinkedIn</span><span>${escapeHtml(data.header.linkedin)}</span></div>` : ''}
        
        <div class="sidebar-heading" style="margin-top: 8mm;">Skills</div>
        <div class="skills-list">${parseSkills(data.skills).map(s => `<div class="skill-item">${escapeHtml(s)}</div>`).join('')}</div>
      </div>
      `}
      
      <div class="main-content">
        ${config.nameInSidebar ? '' : `
        <div class="name-block">
          <h1>${escapeHtml(data.header?.fullName)}</h1>
          <h2>${escapeHtml(data.header?.title)}</h2>
        </div>
        `}
        <div class="section-heading">Professional Summary</div>
        <div style="margin-bottom: 8mm; text-align: justify;">${escapeHtml(data.summary)}</div>
        
        <div class="section-heading">Experience</div>
        ${(data.experience || []).map(exp => `<div class="entry"><div class="entry-header"><div class="entry-title">${escapeHtml(exp.title)}</div><div class="entry-dates">${escapeHtml(exp.dates)}</div></div><div class="entry-subtitle">${escapeHtml(exp.company)} - ${escapeHtml(exp.location)}</div><ul class="entry-bullets">${(exp.bullets || []).map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul></div>`).join('')}
        
        <div class="section-heading">Education</div>
        ${(data.education || []).map(edu => `<div class="entry"><div class="entry-header"><div class="entry-title">${escapeHtml(edu.degree)}</div><div class="entry-dates">${escapeHtml(edu.dates)}</div></div><div class="entry-subtitle">${escapeHtml(edu.institution)} - ${escapeHtml(edu.location)}</div></div>`).join('')}
      </div>
      
      ${config.layout === 'right-sidebar' ? `
      <div class="sidebar">
        ${photoHtml}
        <div class="sidebar-heading">Contact</div>
        <div class="contact-item"><span class="contact-label">Location</span><span>${escapeHtml(data.header?.location)}</span></div>
        <div class="contact-item"><span class="contact-label">Phone</span><span>${escapeHtml(data.header?.phone)}</span></div>
        <div class="contact-item"><span class="contact-label">Email</span><span>${escapeHtml(data.header?.email)}</span></div>
        ${data.header?.linkedin ? `<div class="contact-item"><span class="contact-label">LinkedIn</span><span>${escapeHtml(data.header.linkedin)}</span></div>` : ''}
        
        <div class="sidebar-heading" style="margin-top: 8mm;">Skills</div>
        <div class="skills-list">${parseSkills(data.skills).map(s => `<div class="skill-item">${escapeHtml(s)}</div>`).join('')}</div>
      </div>
      ` : ''}
    </div>
  </body>
  </html>`;

  if (templateName === 'PRO-2') return proBase({ layout: 'left-sidebar', sidebarWidth: '85mm', sidebarBg: '#276282', sidebarText: 'white', sidebarAccent: '#93C5FD', accent: '#276282', accentLight: '#e2e8f0', textAlign: 'left', nameInSidebar: false });
  if (templateName === 'PRO-3') return proBase({ layout: 'left-sidebar', sidebarWidth: '80mm', sidebarBg: '#4bb3c1', sidebarText: 'white', sidebarAccent: '#E0F2FE', accent: '#4bb3c1', accentLight: '#E0F2FE', textAlign: 'center', nameInSidebar: true });
  if (templateName === 'PRO-4') return proBase({ layout: 'top-nav', sidebarWidth: '100%', sidebarBg: '#2c5282', sidebarText: 'white', sidebarAccent: '#BEE3F8', accent: '#2c5282', accentLight: '#BEE3F8', textAlign: 'center', nameInSidebar: true });
  if (templateName === 'PRO-5') return proBase({ layout: 'right-sidebar', sidebarWidth: '70mm', sidebarBg: '#1a202c', sidebarText: '#e2e8f0', sidebarAccent: '#718096', accent: '#1a202c', accentLight: '#e2e8f0', textAlign: 'left', nameInSidebar: false });
  if (templateName === 'PRO-6') return proBase({ layout: 'left-sidebar', sidebarWidth: '75mm', sidebarBg: '#f7fafc', sidebarText: '#1a202c', sidebarAccent: '#e53e3e', accent: '#e53e3e', accentLight: '#fed7d7', textAlign: 'left', nameInSidebar: false });
  if (templateName === 'PRO-7') return proBase({ layout: 'left-sidebar', sidebarWidth: '70mm', sidebarBg: '#2f855a', sidebarText: 'white', sidebarAccent: '#C6F6D5', accent: '#2f855a', accentLight: '#C6F6D5', textAlign: 'left', nameInSidebar: false });

  // PRO-1 (Default)
  return proBase({ layout: 'left-sidebar', sidebarWidth: '75mm', sidebarBg: '#232c39', sidebarText: 'white', sidebarAccent: '#a3b8cc', accent: '#1a202c', accentLight: '#e2e8f0', textAlign: 'left', nameInSidebar: false });
}
