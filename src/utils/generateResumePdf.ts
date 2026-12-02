import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
}

function buildResumeLines(): PdfLine[] {
  const skillNames = SKILLS.map((s) => s.name).join(', ');
  const lines: PdfLine[] = [
    { text: PROFILE.name.toUpperCase(), size: 20, bold: true, gapAfter: 6 },
    { text: `${PROFILE.role} | ${PROFILE.email}`, size: 10.5, gapAfter: 4 },
    {
      text: `GitHub: ${PROFILE.githubUrl}  |  LinkedIn: ${PROFILE.linkedinUrl}`,
      size: 9.5,
      gapAfter: 16,
    },
    { text: 'SUMMARY', size: 12, bold: true, gapAfter: 6 },
    {
      text: 'Aspiring Software Developer focused on full-stack web engineering, clean UI architecture,',
      size: 10,
      gapAfter: 3,
    },
    {
      text: 'and strong computer science fundamentals across C, C++, Java, Python, and React.',
      size: 10,
      gapAfter: 14,
    },
    { text: 'TECHNICAL SKILLS', size: 12, bold: true, gapAfter: 6 },
    { text: skillNames, size: 10, gapAfter: 14 },
    { text: 'FEATURED PROJECTS', size: 12, bold: true, gapAfter: 6 },
  ];

  for (const project of PROJECTS) {
    lines.push({
      text: `${project.title} (${project.technologies.join(', ')})`,
      size: 10.5,
      bold: true,
      gapAfter: 3,
    });
    const wrapped = project.description.match(/.{1,88}(\s|$)/g) ?? [project.description];
    for (const chunk of wrapped) {
      lines.push({ text: chunk.trim(), size: 9.5, gapAfter: 3 });
    }
    lines.push({ text: '', size: 6, gapAfter: 6 });
  }

  lines.push({ text: 'EDUCATION', size: 12, bold: true, gapAfter: 6 });
  lines.push({
    text: 'Bachelor Degree in Computer Science / Engineering (Update with your College & CGPA)',
    size: 10,
    bold: true,
    gapAfter: 3,
  });
  lines.push({
    text: 'Coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Web Development',
    size: 9.5,
    gapAfter: 14,
  });

  lines.push({ text: 'CONNECT', size: 12, bold: true, gapAfter: 6 });
  lines.push({
    text: `Email: ${PROFILE.email}   |   GitHub: @${PROFILE.githubUsername}`,
    size: 10,
    gapAfter: 4,
  });

  return lines;
}

export function generateAndDownloadResumePdf(): void {
  const lines = buildResumeLines();
  let y = 760;
  const commands: string[] = [];

  for (const line of lines) {
    if (line.text) {
      const font = line.bold ? '/F2' : '/F1';
      commands.push('BT');
      commands.push(`${font} ${line.size} Tf`);
      commands.push(`52 ${y} Td`);
      commands.push(`(${escapePdfText(line.text)}) Tj`);
      commands.push('ET');
    }
    y -= line.size + (line.gapAfter ?? 4);
    if (y < 52) break;
  }

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Abhishek_M_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
