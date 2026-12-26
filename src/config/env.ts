import * as dotenv from 'dotenv';

dotenv.config();

export const BASE_URL = (
  process.env.BASE_URL || 'https://portal-frontend.sdi.work.gd'
).replace(/\/$/, '');

export const API_BASE_URL = (
  process.env.API_BASE_URL || `${BASE_URL}/api/v1`
).replace(/\/$/, '');

export interface RoleAccount {
  roleKey: 'pemohon' | 'penyedia' | 'sekretariat';
  roleLabel: string;
  instansiName: string;
  username: string;
  password: string;
}

export const ACCOUNTS: Record<'pemohon' | 'penyedia' | 'sekretariat', RoleAccount> = {
  pemohon: {
    roleKey: 'pemohon',
    roleLabel: 'Pemohon Data (BRIN)',
    instansiName: 'BADAN RISET DAN INOVASI NASIONAL',
    username: process.env.USER_PENGUSUL_USERNAME || 'walidata.de.produsen@yopmail.com',
    password: process.env.USER_PENGUSUL_PASSWORD || '123456789'
  },
  penyedia: {
    roleKey: 'penyedia',
    roleLabel: 'Penyedia / Walidata (Kemendagri)',
    instansiName: 'KEMENTERIAN DALAM NEGERI',
    username: process.env.USER_WALIDATA_USERNAME || 'exchange@test.kemendagri.go.id',
    password: process.env.USER_WALIDATA_PASSWORD || '123456789'
  },
  sekretariat: {
    roleKey: 'sekretariat',
    roleLabel: 'Sekretariat SDI',
    instansiName: 'SEKRETARIAT SDI',
    username: process.env.USER_SEKRETARIAT_USERNAME || 'sekretariat.sdi@yopmail.com',
    password: process.env.USER_SEKRETARIAT_PASSWORD || '123456789'
  }
};

const isHeadless = process.env.HEADLESS === 'true';

export const PLAYWRIGHT_RUNTIME = {
  headless: isHeadless,
  slowMo: Number(process.env.SLOW_MO ?? (isHeadless ? 0 : 450)),
  formStepDelayMs: Number(process.env.FORM_STEP_DELAY_MS ?? (isHeadless ? 0 : 700)),
  typingDelayMs: Number(process.env.TYPING_DELAY_MS ?? (isHeadless ? 0 : 22)),
  actionTimeoutMs: Number(process.env.ACTION_TIMEOUT_MS ?? 45000),
  viewport: isHeadless ? { width: 1920, height: 1080 } : null,
  launchArgs: ['--start-maximized']
};

