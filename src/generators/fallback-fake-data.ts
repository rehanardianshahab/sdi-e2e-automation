import { SdiAutomationPayload } from '../schemas/sdi-e2e.schema.js';
import { ACCOUNTS } from '../config/env.js';
import {
  buildBrinKemendagriPayload,
  KEMENDAGRI_DATASETS,
  BRIN_DATASETS,
  ProviderAgencyKey
} from './brin-kemendagri-data.js';
import {
  getKemenporaDatasetPayload,
  getAllKemenporaDatasets,
  generateRandomRelationalDatasetPayload,
  RandomRelationalOptions,
  relationalDatasetIds
} from './kemenpora-mtn-data.js';

export {
  getKemenporaDatasetPayload,
  getAllKemenporaDatasets,
  generateRandomRelationalDatasetPayload,
  relationalDatasetIds,
  buildBrinKemendagriPayload,
  KEMENDAGRI_DATASETS,
  BRIN_DATASETS
};

function resolveActiveProviderKey(): ProviderAgencyKey {
  const penyedia = ACCOUNTS.penyedia.instansiName.toUpperCase();
  if (penyedia.includes('RISET') || penyedia.includes('BRIN')) {
    return 'BRIN';
  }
  return 'KEMENDAGRI';
}

/**
 * Menghasilkan payload SDI E2E relasional yang otomatis menyesuaikan
 * instansi Penyedia aktif (Kementerian Dalam Negeri atau BRIN).
 */
export function getDynamicRelationalSdiPayload(
  options: RandomRelationalOptions & { provider?: ProviderAgencyKey } = {}
): SdiAutomationPayload {
  const provider = options.provider || resolveActiveProviderKey();
  return buildBrinKemendagriPayload(provider);
}

/**
 * Fallback data default sesuai instansi Penyedia aktif (Kemendagri / BRIN).
 */
export const FALLBACK_FAKE_DATA: SdiAutomationPayload = buildBrinKemendagriPayload(
  resolveActiveProviderKey(),
  0
);
