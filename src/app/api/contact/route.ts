import { createRequestHandler } from '@/server/notifications';
export const runtime = 'nodejs';
export const maxDuration = 30;
export const POST = createRequestHandler('contact');
