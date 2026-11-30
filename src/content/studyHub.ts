Warning: truncated output (original token count: 3960)
Total output lines: 402

import paiA from '../../psas_study_hub_v5/paket/Paket_A/PAI/soal.json';
import paiB from '../../psas_study_hub_v5/paket/Paket_B/PAI/soal.json';
import paiC from '../../psas_study_hub_v5/paket/Paket_C/PAI/soal.json';
import pancasilaA from '../../psas_study_hub_v5/paket/Paket_A/PENDIDIKAN_PANCASILA/soal.json';
import pancasilaB from '../../psas_study_hub_v5/paket/Paket_B/PENDIDIKAN_PANCASILA/soal.j…3760 tokens truncated…k: false, errors } : { ok: true };
}

export const hubValidation: HubValidation = validateHubSubjects();

export function getHubSubject(subjectId: string): HubSubject | undefined {
  return HUB_SUBJECTS.find((subject) => subject.subjectId === subjectId);
}

export function getHubQuestions(subjectId: string, pkg: PackageId): Question[] {
  return getHubSubject(subjectId)?.questions[pkg] ?? [];
}

