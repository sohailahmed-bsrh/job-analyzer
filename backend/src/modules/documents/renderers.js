import { renderAts } from './renderers/cv/ats.js';
import { renderEuropass } from './renderers/cv/europass.js';
import { renderProfessional } from './renderers/cv/professional.js';
import { renderCoverLetter as renderCL } from './renderers/cl/coverLetter.js';

export function renderResume(data, templateName) {
  const upperTemplate = (templateName || '').toUpperCase();
  if (upperTemplate.startsWith('ATS')) {
    return renderAts(data, upperTemplate);
  }
  if (upperTemplate.startsWith('EUROPASS')) {
    return renderEuropass(data, upperTemplate);
  }
  if (upperTemplate.startsWith('PRO')) {
    return renderProfessional(data, upperTemplate);
  }
  
  // Default to ATS-1 if not found
  return renderAts(data, 'ATS-1');
}

export function renderCoverLetter(data, templateName = 'CL-1') {
  return renderCL(data, templateName);
}
