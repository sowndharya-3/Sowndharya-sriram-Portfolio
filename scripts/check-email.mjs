import nextEnv from '@next/env';
import { createMailTransport, mailConfiguration } from '../src/server/notifications.ts';

// Load ignored local settings without printing their values.
nextEnv.loadEnvConfig(process.cwd());
const config = mailConfiguration();
if (!config) {
  console.error(
    'Email is not configured. Add SMTP_USER and SMTP_PASSWORD privately; see docs/BACKEND-SETUP.md.',
  );
  process.exitCode = 1;
} else {
  const transport = createMailTransport(config);
  try {
    await transport.verify();
    console.log(
      'SMTP connection and authentication succeeded. No email was sent; confirm inbox delivery with a real request after deployment.',
    );
  } catch (error) {
    const known = ['EAUTH', 'ECONNECTION', 'ETIMEDOUT', 'EDNS', 'ESOCKET', 'ETLS'];
    const code = known.includes(error?.code) ? error.code : 'SMTP_CHECK_FAILED';
    console.error(
      `SMTP check failed (${code}). Review the private settings and account access; see docs/BACKEND-SETUP.md.`,
    );
    process.exitCode = 1;
  } finally {
    transport.close();
  }
}
