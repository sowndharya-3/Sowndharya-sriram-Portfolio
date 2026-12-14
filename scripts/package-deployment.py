"""Package the full Next.js application without credentials or private artifacts."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
from zipfile import ZIP_DEFLATED, ZipFile

sys.stdout.reconfigure(encoding='utf-8')

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / 'output' / 'deployment' / 'sowndharya-portfolio-deployment.zip'
ROOT_FILES = {
    'package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json',
    'postcss.config.mjs', 'playwright.config.ts', 'next-env.d.ts',
    '.env.example', '.gitignore', '.prettierrc.json', '.prettierignore', 'README.md', 'vercel.json',
}
DIRECTORIES = {'src', 'public', 'scripts', 'tests', 'docs'}
EXCLUDED = {'node_modules', '.next', '.git', '.vercel', '__pycache__', 'output', 'tmp', 'out'}

if not (ROOT / '.next' / 'BUILD_ID').is_file():
    raise SystemExit('Run npm run build successfully before packaging.')

def git(*args):
    result = subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True)
    return result.stdout.strip()

has_git = (ROOT / '.git').exists()
commit = git('rev-parse', 'HEAD') if has_git else None
dirty = bool(git('status', '--porcelain')) if has_git else None
tracked = set(git('ls-files', '-z').split('\0')) if has_git else None
files = []
for name in sorted(ROOT_FILES):
    path = ROOT / name
    if not path.is_file():
        raise SystemExit(f'Required application file is missing: {name}')
    files.append(path)
for directory in sorted(DIRECTORIES):
    for path in sorted((ROOT / directory).rglob('*')):
        relative = path.relative_to(ROOT)
        if not path.is_file() or any(part in EXCLUDED for part in relative.parts):
            continue
        if tracked is not None and relative.as_posix() not in tracked:
            continue
        if path.is_symlink() or not path.resolve().is_relative_to(ROOT):
            raise SystemExit(f'Refusing an external file: {relative}')
        if any(part.startswith('.env') for part in relative.parts) or path.suffix in {'.pyc', '.tsbuildinfo'}:
            continue
        files.append(path)

payload = {path.relative_to(ROOT).as_posix(): path.read_bytes() for path in files}
required = {
    'src/app/api/resume-request/route.ts', 'src/app/api/contact/route.ts',
    'src/server/notifications.ts', 'src/data/content.json', 'docs/BACKEND-SETUP.md',
}
if not required.issubset(payload):
    raise SystemExit('The application package is incomplete.')

payload['DEPLOYMENT.txt'] = (
    'Sowndharya Portfolio - Next.js application package\n\n'
    'This archive includes the frontend and notification backend. It is not a static webroot.\n'
    'Requires Node.js 22.x: npm ci, npm run build, npm start.\n'
    'For Vercel, use the Next.js preset and leave Output Directory automatic.\n'
    'Repository: https://github.com/sowndharya-3/Sowndharya-sriram-Portfolio\n'
    'Add email credentials privately as described in docs/BACKEND-SETUP.md.\n'
    'No credentials, private resume draft, dependencies or generated caches are included.\n'
    'Live email delivery requires account setup and an inbox check.\n'
    f'Source commit: {commit or "unavailable (extracted source)"}\n'
    f'Uncommitted source changes at packaging: {dirty}\n'
).encode('utf-8')
manifest = {
    'format': 'nextjs-application-source',
    'sourceCommit': commit,
    'uncommittedChanges': dirty,
    'files': {name: hashlib.sha256(data).hexdigest() for name, data in sorted(payload.items())},
}
payload['DEPLOYMENT-MANIFEST.json'] = (json.dumps(manifest, indent=2) + '\n').encode('utf-8')
DESTINATION.parent.mkdir(parents=True, exist_ok=True)
temporary = DESTINATION.with_suffix('.zip.tmp')
with ZipFile(temporary, 'w', ZIP_DEFLATED, compresslevel=9) as archive:
    for name, data in sorted(payload.items()):
        archive.writestr(name, data)
with ZipFile(temporary) as archive:
    if archive.testzip() or len(archive.namelist()) != len(payload):
        raise SystemExit('Archive integrity check failed.')
    for name, digest in manifest['files'].items():
        if hashlib.sha256(archive.read(name)).hexdigest() != digest:
            raise SystemExit(f'Archive hash mismatch: {name}')
os.replace(temporary, DESTINATION)
print(f'Created {DESTINATION}')
print(f'{len(payload)} files; {DESTINATION.stat().st_size:,} bytes; SHA-256 manifest verified.')
