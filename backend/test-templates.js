import fs from 'fs';
import { prisma } from './src/infrastructure/db/prisma.js';
import * as candidateService from './src/modules/candidate/candidate.service.js';
import * as jobService from './src/modules/jobs/job.service.js';
import { generateResume } from './src/modules/generation/generation.service.js';

async function verifyTemplate(workspaceId, jobId, templateId, expectedSignature) {
  console.log(`\n--- TESTING TEMPLATE: ${templateId} ---`);
  console.log(`TEMPLATE CLICKED: ${templateId}`);
  console.log(`GENERATING WITH TEMPLATE: ${templateId}`);
  
  const resume = await generateResume(workspaceId, jobId, { template: templateId, tone: 'PROFESSIONAL' });
  
  console.log(`FINAL TEMPLATE ID: ${resume.template}`);

  if (resume.template !== templateId) {
    throw new Error(`Mismatch! Expected ${templateId} but got ${resume.template}`);
  }

  // Check HTML for visual signatures
  if (!resume.html.includes(expectedSignature)) {
    throw new Error(`Visual verification failed! Template ${templateId} missing signature '${expectedSignature}'`);
  }

  console.log(`Visual verification passed for ${templateId} (found signature: '${expectedSignature}')`);
}

async function runTests() {
  const workspaceId = 'verify-test-workspace-' + Date.now();
  console.log('Setup workspace:', workspaceId);

  const profile = {
    name: 'Jane Doe',
    headline: 'Senior Full Stack Developer',
    location: 'Remote',
    summary: 'A passionate developer.',
    skills: ['JavaScript', 'React', 'Node.js'],
    experience: [{
      company: 'Tech Corp',
      title: 'Senior Developer',
      startDate: '2020',
      endDate: 'Present',
      description: 'Built scalable web apps.'
    }],
    education: []
  };
  await candidateService.saveProfile(workspaceId, profile);

  const job = await jobService.createJob(workspaceId, {
    sourceType: 'TEXT',
    title: 'Senior Frontend Engineer',
    content: 'Looking for React skills.'
  });
  
  await jobService.analyzeJob(workspaceId, job.id);
  await jobService.matchJob(workspaceId, job.id);

  // ATS-1 has europass-logo in ats.js line 52
  await verifyTemplate(workspaceId, job.id, 'ATS-1', 'europass-logo');

  // ATS-4 has headerAlign: 'left', headerBorder: '2px solid #333'
  await verifyTemplate(workspaceId, job.id, 'ATS-4', '2px solid #333'); 

  // EUROPASS-2 has sidebarRight: true which sets order: 2
  await verifyTemplate(workspaceId, job.id, 'EUROPASS-2', 'order: 2;');

  // PRO-4 uses top-nav layout which sets flex-direction: column
  await verifyTemplate(workspaceId, job.id, 'PRO-4', 'flex-direction: column');

  console.log('\nALL TESTS PASSED: Selected template = Final rendered template');
}

runTests().catch(e => {
  console.error('Test failed:', e);
  process.exit(1);
});
