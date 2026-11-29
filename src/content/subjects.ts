import { getHubSubject, HUB_SUBJECTS, type HubSubject } from './studyHub';

export type SubjectStatus = 'available' | 'incomplete';
export type SubjectModule = HubSubject;

/** Registry v5: empat mapel dan jumlah soal per mapel yang berbeda. */
export const SUBJECT_MODULES: readonly SubjectModule[] = HUB_SUBJECTS;

export function getSubjectModule(subjectId: string): SubjectModule | undefined {
  return getHubSubject(subjectId);
}

