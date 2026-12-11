"""Create a review-only resume from the same verified content used by the site.

Run: python scripts/create_resume.py
The resulting PDF is intentionally outside public/ and is not downloadable on the site.
"""
from pathlib import Path
import json
import sys
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether

ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding='utf-8')
data = json.loads((ROOT / 'src/data/content.json').read_text(encoding='utf-8'))
output = ROOT / 'output/pdf/sowndharya-resume-review.pdf'
output.parent.mkdir(parents=True, exist_ok=True)
navy = colors.HexColor('#14213D')
blue = colors.HexColor('#2860B6')
muted = colors.HexColor('#526073')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='NameCustom', fontName='Helvetica-Bold', fontSize=27, leading=31, textColor=navy, spaceAfter=7))
styles.add(ParagraphStyle(name='SubtitleCustom', fontName='Helvetica', fontSize=10.2, leading=15, textColor=blue, spaceAfter=9))
styles.add(ParagraphStyle(name='BodyCustom', fontName='Helvetica', fontSize=9, leading=12.5, textColor=navy, spaceAfter=6))
styles.add(ParagraphStyle(name='SmallCustom', fontName='Helvetica', fontSize=8, leading=11, textColor=muted, spaceAfter=4))
styles.add(ParagraphStyle(name='SectionCustom', fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=blue, spaceBefore=10, spaceAfter=7))
styles.add(ParagraphStyle(name='RoleCustom', fontName='Helvetica-Bold', fontSize=10.2, leading=14, textColor=navy, spaceAfter=4))
styles.add(ParagraphStyle(name='BulletCustom', fontName='Helvetica', fontSize=8.7, leading=12.8, textColor=navy, leftIndent=10, firstLineIndent=-8, spaceAfter=4))

def clean(text):
    return escape(str(text).replace('—','-').replace('–','-').replace('’',"'").replace('·',' | '))
def p(text, style='BodyCustom'):
    return Paragraph(clean(text), styles[style])
def section(text):
    return p(text.upper(), 'SectionCustom')
def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#D9E1EC'))
    canvas.line(19*mm, 17*mm, 191*mm, 17*mm)
    canvas.setFont('Helvetica', 7)
    canvas.setFillColor(muted)
    canvas.drawString(19*mm, 12*mm, 'SOWNDHARYA S  /  DRAFT FOR REVIEW - NOT FOR PUBLIC DISTRIBUTION')
    canvas.drawRightString(191*mm, 12*mm, str(doc.page))
    canvas.restoreState()

story = []
person = data['person']
story += [p(person['name'].upper(),'NameCustom'), p(person['title'],'SubtitleCustom')]
story.append(p(person['location']+'  |  '+person['email'],'SmallCustom'))
story.append(Paragraph('<link href="'+person['linkedin']+'" color="#2860B6">LinkedIn: sowndharya-sriram-52b405320</link>  |  <link href="'+person['github']+'" color="#2860B6">GitHub: sowndharya-3</link>',styles['SmallCustom']))
story += [section('Professional summary'),p(person['introduction'])]
story.append(p('I work across requirements, UI/UX, frontend and backend development, integration, testing and deployment coordination, with Generative AI supporting a human-reviewed development process.'))
story.append(section('Professional experience'))
for job in data['experience']:
    story += [p(job['company']+'  |  '+job['dates'],'RoleCustom'),p(job['role'],'BodyCustom'),p(job['note'],'SmallCustom')]
    for bullet in job['responsibilities']:
        story.append(p('- '+bullet,'BulletCustom'))
    project_titles=[next(x['title'] for x in data['projects'] if x['slug']==s) for s in job['projectSlugs']]
    story.append(p('Selected portfolio work: '+', '.join(project_titles),'SmallCustom'))
    story.append(Spacer(1,1*mm))
story.append(section('Technical and professional toolkit'))
for group in data['skillGroups']:
    story.append(Paragraph('<b>'+clean(group['name'])+':</b> '+clean(', '.join(group['items'])),styles['SmallCustom']))

story.append(PageBreak())
story += [p('SELECTED WORK & LEARNING','NameCustom'),p('Selected projects. Verified experience. Ongoing exploration.','SubtitleCustom')]
story.append(section('Selected projects'))
for project in data['projects'][:6]:
    notes = {
      'matrimonial':'Professional project at seo9ine. Website and mobile application development for a matrimonial platform. Specific features and release details await original project documentation.',
      'genedit-ui':'Ongoing M.E. academic project. Phase I defines a hybrid Generative UI framework combining natural-language instructions, component selection and direct manipulation. Research, architecture, requirements and evaluation planning are documented; implementation results are not claimed.',
      'sol-ai':'Professional project at amasQIS.ai. UI/UX design and application development for a green hydrogen and solar energy platform, with a focus on simplifying technical workflows.',
      'crm-platform':'Professional project at amasQIS.ai. End-to-end CRM product work across requirements, UI/UX, frontend, backend, implementation, testing and support.',
      'nexlaun-ai':'B.E. academic project exploring AI-based product analysis and recommendations for sales seasons, marketing strategies and promotional opportunities. Technical implementation and measured results require original documentation.',
      'zingmart':'Grocery application confirmed in the portfolio brief. Focused on product discovery and everyday shopping experiences. Specific contributions, stack and implementation status await the original project documentation.'
    }
    story.append(KeepTogether([p(project['title'],'RoleCustom'),p(notes[project['slug']]),Spacer(1,1*mm)]))
story.append(section('Education'))
for item in data['education']:
    story += [p(item['degree'],'RoleCustom'),p(item['school']+'  |  '+item['dates'],'SmallCustom'),p(item['detail'],'SmallCustom'),Spacer(1,1*mm)]
story.append(section('Certifications and learning'))
for item in data['certifications']:
    story.append(p(item['name']+'  |  '+item['issuer'],'SmallCustom'))
story.append(Spacer(1,1*mm))
story.append(p('Review note: Prepared from the supplied resume, corrected project scope and GenEdit UI Phase-I report. The V3 brief confirms the spelling Nexlaun AI. Project-specific release details require confirmation. Suggested additions follow on the next page.','SmallCustom'))
story.append(PageBreak())
story += [p('SUGGESTED PROJECT ADDITIONS','NameCustom'),p('Portfolio additions - proposed resume content for owner review','SubtitleCustom')]
story.append(p('These additions reflect the V3 brief and the owner\'s 11 December 2026 project clarification. Employers, dates, tools and release details have not been supplied. This review draft has not been published.'))
for project in data['projects'][6:]:
    story.append(KeepTogether([section(project['title']),p(project['roleLabel'],'RoleCustom'),p(project['description']),p('Industry: '+project['industry'],'SmallCustom')]))
story.append(Spacer(1, 3*mm))
story.append(p('Review note: Lead Management Platform is separate from CRM Platform and DBS Agencies. Predictive Maintenance contributions are CV model UI design and annotation work; model development is not claimed. Confirm project dates, employer where applicable, exact tools and release details before final publication.','SmallCustom'))

doc = SimpleDocTemplate(str(output), pagesize=(210*mm,297*mm), rightMargin=19*mm, leftMargin=19*mm, topMargin=19*mm, bottomMargin=24*mm, title='Sowndharya S - Corrected Resume - Review Draft', author='Sowndharya S')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(output)
