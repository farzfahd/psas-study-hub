import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { useApp } from './context';
import { bankValidation } from '../lib/bank';
import {
  createAttempt,
  countAnswered,
  goToQuestion,
  isMarked,
  setAnswer,
  submitAttempt,
  toggleMark,
} from '../lib/attempt';
import { formatDateTime, formatPercentage } from '../lib/format';
import { getMateriTopic } from '../content/materi';
import { getSubjectModule, SUBJECT_MODULES, type SubjectModule } from '../content/subjects';
import { getHubQuestions, hubValidation } from '../content/studyHub';
import { getExamIndicators } from '../content/indicators';
import { getBahasaIndonesiaPackageLabel, type SubjectStimulus } from '../content/bahasaIndonesia';
import { CHANGELOG } from '../content/changelog';
import {
  getScheduleContext,
  groupScheduleByDate,
  type ExamScheduleEntry,
} from '../content/schedule';
import { AL_MAIDAH_5_32 } from '../content/quran';
import { Link, useRouter } from '../lib/router';
import type {
  Attempt,
  OptionId,
  PackageId,
  Question,
  QuestionOutcome,
  SourceInfo,
  MateriSection,
  MateriTable,
  QuestionAnswer,
} from '../lib/types';
import { ALL_PACKAGE_IDS } from '../lib/types';
import { ConfirmSubmitDialog } from '../components/ConfirmSubmitDialog';
import { ExplanationContent } from '../components/ExplanationContent';
import { Footer } from '../components/Footer';
import {
  IconAlert,
  IconArrowRight,
  IconBook,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconGrid,
  IconInfo,
  IconRefresh,
} from '../components/Icons';
import { OptionList } from '../components/OptionList';
import { MultipleOptionList } from '../components/MultipleOptionList';
import { MarkdownDocument } from '../components/MarkdownDocument';
import { ProgressPanel } from '../components/ProgressPanel';
import { QuestionNavigator } from '../components/QuestionNavigator';
import { RichText } from '../components/RichText';
import { StorageNotice } from '../components/StorageNotice';
import { TopBar } from '../components/TopBar';
import { UpdateNotice } from '../components/UpdateNotice';

function Page({
  children,
  narrow = false,
}: {
  children: ReactNode;
  narrow?: boolean;
}): ReactElement {
  const { store } = useApp();
  return (
    <>
      <TopBar />
      <StorageNotice persistent={store.persistent} />
      <main
        className={`mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 ${narrow ? 'max-w-4xl' : 'max-w-6xl'}`}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}

function ErrorPage({ errors }: { errors: string[] }): ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <section className="card w-full max-w-2xl p-6 sm:p-8" role="alert">
        <div className="flex items-start gap-3">
          <IconAlert className="mt-1 shrink-0 text-error" />
          <div>
            <h1 className="text-xl font-bold text-ink">Bank soal tidak dapat digunakan</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Aplikasi dihentikan agar tidak menampilkan soal pengganti atau data yang tidak valid.
            </p>
          </div>
        </div>
        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-error">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function App(): ReactElement {
  if (!bankValidation.ok) return <ErrorPage errors={bankValidation.errors} />;
  if (!hubValidation.ok) return <ErrorPage errors={hubValidation.errors} />;
  return <RoutedApp />;
}

function RoutedApp(): ReactElement {
  const { segments } = useRouter();
  const route = segments[0] ?? '';
  const second = segments[1];

  if (route === '') return <HomePage />;
  if (route === 'subjects') {
    if (second && segments[2] === 'indicators') return <IndicatorsPage subjectId={second} />;
    if (second && segments[2] === 'material' && segments[3]) {
      return <HubTopicDetailPage subjectId={second} topicSlug={segments[3]} />;
    }
    if (
      second &&
      segments[2] === 'practice' &&
      segments[3] &&
      ALL_PACKAGE_IDS.includes(segments[3] as PackageId)
    ) {
      return (
        <PracticePage
          key={`${second}-${segments[3]}-${segments[4] ?? ''}`}
          subjectId={second}
          pkg={segments[3] as PackageId}
          attemptId={segments[4]}
        />
      );
    }
    return second ? <SubjectPage subjectId={second} /> : <SubjectsPage />;
  }
  if (route === 'logs') return <LogsPage />;
  if (route === 'materi') return <SubjectsPage />;
  if (route === 'latihan') {
    if (second && ALL_PACKAGE_IDS.includes(second as PackageId))
      return (
        <PracticePage
          key={`${second}-${segments[2] ?? ''}`}
          subjectId="pai-xii"
          pkg={second as PackageId}
          attemptId={segments[2]}
        />
      );
    if (second && getSubjectModule(second)) return <PracticeSubjectPage subjectId={second} />;
    return <PracticeDirectoryPage />;
  }
  if (route === 'hasil' && second) return <ResultPage attemptId={second} />;
  return <NotFoundPage />;
}

function LogsPage(): ReactElement {
  return (
    <Page narrow>
      <header>
        <p className="text-sm font-semibold text-primary">Transparansi pembaruan</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Logs perubahan</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Ringkasan fitur, data, dan perbaikan yang diperbarui di PSAS Study Hub. Waktu ditampilkan
          dalam WIB (Asia/Jakarta).
        </p>
      </header>

      <section className="mt-8 space-y-4" aria-label="Daftar perubahan aplikasi">
        {CHANGELOG.map((entry, index) => (
          <article
            key={entry.id}
            className={`rounded-2xl border p-5 sm:p-6 ${index === 0 ? 'border-primary/25 bg-soft-violet' : 'border-line bg-surface'}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <time className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    {entry.date} · {entry.time}
                  </time>
                  {index === 0 && (
                    <span className="rounded-full bg-cyan px-2 py-1 text-[11px] font-bold text-white">
                      Terbaru
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-xl font-bold text-ink">{entry.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink">
              {entry.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <div className="mt-6 rounded-xl border border-line bg-canvas p-4 text-sm leading-relaxed text-muted">
        Logs hanya mencatat perubahan aplikasi dan sumber belajar. Tidak ada data pengguna atau
        progres pribadi yang dikirim ke server.
      </div>
    </Page>
  );
}

function HomePage(): ReactElement {
  const { store } = useApp();
  const summary = store.summary();
  const scheduleContext = getScheduleContext();
  const scheduledSubjectIds = new Set(
    scheduleContext.entries.flatMap((entry) => (entry.subjectId ? [entry.subjectId] : [])),
  );
  const contextualSubjects = SUBJECT_MODULES.filter((subject) =>
    scheduledSubjectIds.has(subject.subjectId),
  );
  const questionsByPackage = Object.fromEntries(
    ALL_PACKAGE_IDS.map((pkg) => [pkg, getHubQuestions('pai-xii', pkg)]),
  );
  return (
    <Page>
      <UpdateNotice />
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-[#315BD8] to-cyan px-5 py-8 text-white shadow-lg sm:px-8 sm:py-10">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
          PSAS Study Hub · 2026/2027
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Persiapan PSAS yang rapi, dari materi sampai latihan.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">
          Belajar tanpa login dan tanpa data pribadi. Pilih mata pelajaran, pelajari indikatornya,
          lalu lanjutkan latihan kapan saja dari perangkat ini.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/latihan"
            className="btn bg-white text-primary no-underline hover:bg-soft-violet"
          >
            Mulai latihan <IconArrowRight width={18} height={18} />
          </Link>
          <Link
            to="/subjects"
            className="btn border border-white/40 bg-white/10 text-white no-underline hover:bg-white/20"
          >
            Lihat mapel
          </Link>
        </div>
      </section>

      <ScheduleCalendar context={scheduleContext} />

      <section className="mt-10" aria-labelledby="subjects-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-primary">Belajar sesuai jadwal</p>
            <h2 id="subjects-heading" className="mt-1 text-2xl font-bold text-ink">
              Mata pelajaran berikutnya
            </h2>
          </div>
          <Link to="/subjects" className="text-sm font-semibold text-primary-hover underline">
            Lihat semua mapel
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {contextualSubjects.map((subject) => (
            <SubjectCard key={subject.subjectId} subject={subject} />
          ))}
          {contextualSubjects.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-canvas p-5 text-sm text-muted md:col-span-2">
              Belum ada mapel yang terhubung dengan sesi ujian berikutnya. Semua mapel tetap dapat
              dibuka melalui direktori lengkap.
            </div>
          )}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="packages-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-primary">Latihan lintas mata pelajaran</p>
            <h2 id="packages-heading" className="mt-1 text-2xl font-bold text-ink">
              Pilih mata pelajaran dan paket
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Beranda menampilkan mapel yang sedang atau paling dekat dengan jadwal. Mapel lain tetap
            tersedia melalui menu Mapel dan Latihan.
          </p>
        </div>
        <div className="mt-5 space-y-6">
          {contextualSubjects.map((subject) => (
            <SubjectPracticePanel key={subject.subjectId} subject={subject} />
          ))}
          {contextualSubjects.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-canvas p-5 text-sm text-muted">
              Sesi berikutnya belum memiliki modul latihan di website. Jadwal tetap tampil di
              kalender, dan semua materi serta latihan dapat dibuka dari halaman Mapel serta navbar
              Latihan.
            </div>
          )}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="topics-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-cyan">Belajar ringkas</p>
            <h2 id="topics-heading" className="mt-1 text-2xl font-bold text-ink">
              Materi yang diujikan
            </h2>
          </div>
          <Link to="/subjects" className="text-sm font-semibold text-primary-hover underline">
            Semua mapel
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {SUBJECT_MODULES.map((subject) => (
            <article
              key={subject.subjectId}
              className="card flex items-center justify-between gap-4 p-5"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {subject.topics.length} topik · {subject.indicatorCount} indikator
                </p>
                <h3 className="mt-1 text-lg font-bold text-ink">{subject.name}</h3>
                <p className="mt-1 text-sm text-muted">
                  Buka halaman mapel untuk melihat setiap topik dalam card terpisah.
                </p>
              </div>
              <Link
                to={`/subjects/${subject.subjectId}`}
                className="btn btn-secondary shrink-0 no-underline"
                aria-label={`Lihat materi ${subject.name}`}
              >
                Buka <IconArrowRight width={18} height={18} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <ProgressPanel summary={summary} questionsByPackage={questionsByPackage} />
      </section>
    </Page>
  );
}

function ScheduleCalendar({
  context,
}: {
  context: ReturnType<typeof getScheduleContext>;
}): ReactElement {
  const groups = groupScheduleByDate();
  return (
    <section className="mt-10" aria-labelledby="schedule-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-cyan">Kalender PSAS</p>
          <h2 id="schedule-heading" className="mt-1 text-2xl font-bold text-ink">
            Jadwal kelas XII
          </h2>
        </div>
        <p className="text-xs text-muted">Waktu mengikuti perangkat kamu</p>
      </div>
      <div className="mt-5 rounded-3xl border border-primary/15 bg-soft-violet p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
          {context.title}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{context.description}</p>
        {context.entries.length > 0 && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {context.entries.map((entry) => (
              <ScheduleEntryCard key={entry.id} entry={entry} featured />
            ))}
          </div>
        )}
      </div>
      <details className="mt-4 rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <summary className="cursor-pointer list-none font-bold text-ink">
          Lihat kalender lengkap 30 November–8 Desember 2026
        </summary>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.date} className="rounded-2xl border border-line bg-canvas p-4">
              <h3 className="font-bold text-ink">{group.dayLabel}</h3>
              <div className="mt-3 space-y-2">
                {group.entries.map((entry) => (
                  <ScheduleEntryCard key={entry.id} entry={entry} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

function ScheduleEntryCard({
  entry,
  featured = false,
}: {
  entry: ExamScheduleEntry;
  featured?: boolean;
}): ReactElement {
  return (
    <div
      className={`rounded-xl border px-3 py-3 ${featured ? 'border-primary/20 bg-surface' : 'border-line bg-surface'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={`font-bold ${featured ? 'text-primary-hover' : 'text-ink'}`}>
          {entry.subjectLabel}
        </p>
        <span className="shrink-0 rounded-full bg-canvas px-2 py-1 text-[11px] font-bold text-muted">
          Sesi {entry.session}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">
        {entry.start}–{entry.end}
        {entry.subjectId ? ' · Latihan tersedia' : ''}
      </p>
    </div>
  );
}

function QuestionStimulusCard({
  stimulus,
  packageId,
}: {
  stimulus: SubjectStimulus;
  packageId: PackageId;
}): ReactElement {
  return (
    <aside
      className="mb-6 rounded-2xl border border-cyan/35 bg-soft-cyan p-4 sm:p-5"
      aria-label="Stimulus soal"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">
            {stimulus.kind === 'infographic' ? 'Stimulus infografis' : 'Stimulus teks'}
          </p>
          <h2 className="mt-1 text-lg font-bold text-ink">{stimulus.title}</h2>
        </div>
        <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-muted">
          Paket {getBahasaIndonesiaPackageLabel(packageId)}
        </span>
      </div>
      {stimulus.imageSrc && (
        <img
          src={stimulus.imageSrc}
          alt={`Infografis ${stimulus.title}`}
          className="mt-4 max-h-80 w-full rounded-xl border border-line bg-white object-contain"
        />
      )}
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
        {stimulus.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-4 text-xs font-semibold text-muted">
        Stimulus ini digunakan oleh soal nomor: {stimulus.questionNumbers.join(', ')}.
      </p>
    </aside>
  );
}

function SubjectCard({ subject }: { subject: SubjectModule }): ReactElement {
  return (
    <article className="card flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-violet text-primary">
          <IconBook />
        </span>
        <span className="rounded-full bg-soft-cyan px-2.5 py-1 text-xs font-bold text-ink">
          {subject.status === 'available' ? 'Tersedia' : 'Dalam penyusunan'}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-ink">{subject.name}</h3>
      <p className="mt-1 text-sm text-muted">
        {subject.grade} · {subject.semester} · {subject.academicYear}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{subject.description}</p>
      <p className="mt-4 text-xs font-semibold text-primary">
        {subject.indicatorCount} indikator · {subject.topicCount} topik ·{' '}
        {subject.packageIds.length} paket latihan
      </p>
      <Link
        to={`/subjects/${subject.subjectId}`}
        className="btn btn-primary mt-4 w-full no-underline"
      >
        Buka mata pelajaran <IconArrowRight width={18} height={18} />
      </Link>
    </article>
  );
}

function SubjectPracticePanel({ subject }: { subject: SubjectModule }): ReactElement {
  const { store } = useApp();
  const attempts = store.listAttempts();
  return (
    <article className="rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {subject.grade} · {subject.semester}
          </p>
          <h3 className="mt-1 text-xl font-bold text-ink">{subject.name}</h3>
          <p className="mt-1 text-sm text-muted">{subject.description}</p>
        </div>
        <Link to={`/subjects/${subject.subjectId}`} className="btn btn-secondary no-underline">
          Lihat mapel <IconArrowRight width={18} height={18} />
        </Link>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {subject.packageIds.map((pkg) => {
          const isMots = pkg === 'MOTS';
          const isHots = pkg === 'HOTS';
          const inProgress = attempts.find(
            (attempt) =>
              attempt.subjectId === subject.subjectId &&
              attempt.package === pkg &&
              attempt.status === 'in_progress',
          );
          const questionCount = subject.questions[pkg].length;
          const multipleCount = subject.questions[pkg].filter(
            (question) => question.type === 'multiple_choice',
          ).length;
          return (
            <div
              key={pkg}
              className={`rounded-2xl border p-4 ${isMots ? 'border-amber-300 bg-amber-50' : isHots ? 'border-red-300 bg-red-50' : 'border-line bg-canvas'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${isMots ? 'bg-amber-200 text-amber-900' : isHots ? 'bg-red-200 text-red-800' : 'bg-soft-violet text-primary'}`}
                >
                  {pkg}
                </span>
                {inProgress && (
                  <span className="rounded-full bg-soft-cyan px-2 py-1 text-[11px] font-bold text-ink">
                    Berjalan
                  </span>
                )}
              </div>
              <h4 className="mt-3 font-bold text-ink">
                Paket {pkg}
                {(isMots || isHots) && (
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold ${isMots ? 'bg-amber-200 text-amber-900' : 'bg-red-200 text-red-800'}`}
                  >
                    {isMots ? 'Menengah' : 'Tinggi'}
                  </span>
                )}
              </h4>
              <p className="mt-1 text-sm text-muted">
                {questionCount} soal ·{' '}
                {multipleCount > 0
                  ? `${questionCount - multipleCount} PG + ${multipleCount} PGK`
                  : 'pilihan ganda A–E'}
              </p>
              <Link
                to={`/subjects/${subject.subjectId}/practice/${pkg}`}
                className="btn btn-primary mt-4 w-full no-underline"
              >
                {inProgress ? 'Lanjutkan' : 'Mulai paket'} <IconArrowRight width={18} height={18} />
              </Link>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function SubjectsPage(): ReactElement {
  return (
    <Page>
      <header>
        <p className="text-sm font-semibold text-primary">PSAS Study Hub</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Direktori mata pelajaran</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Setiap mata pelajaran memiliki kisi-kisi, materi, latihan, dan progres yang terpisah.
          Modul yang belum memiliki sumber tidak diisi dengan konten generik.
        </p>
      </header>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {SUBJECT_MODULES.map((subject) => (
          <SubjectCard key={subject.subjectId} subject={subject} />
        ))}
      </div>
    </Page>
  );
}

function SubjectPage({ subjectId }: { subjectId: string }): ReactElement {
  const subject = getSubjectModule(subjectId);
  if (!subject)
    return <NotFoundPage message="Mata pelajaran belum tersedia dalam modul proyek ini." />;
  if (subject.subjectId !== 'pai-xii') return <GenericSubjectPage subject={subject} />;
  return (
    <Page>
      <Link to="/subjects" className="text-sm font-semibold text-primary-hover underline">
        ← Direktori mata pelajaran
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-primary">
          {subject.grade} · {subject.semester}
        </p>
        <h1 className="mt-1 max-w-3xl text-3xl font-bold text-ink">{subject.name}</h1>
        <p className="mt-3 max-w-2xl text-muted">{subject.description}</p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Indikator" value={`${subject.indicatorCount}`} tone="primary" />
        <Stat label="Topik" value={`${subject.topicCount}`} tone="success" />
        <Stat label="Paket latihan" value={`${subject.packageIds.length}`} tone="warning" />
      </div>
      <section
        className="mt-8 rounded-2xl border border-primary/20 bg-soft-violet p-5 sm:p-6"
        aria-labelledby="indicator-card-heading"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">Dokumen kisi-kisi</p>
            <h2 id="indicator-card-heading" className="mt-1 text-xl font-bold text-ink">
              Indikator soal PSAS
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Daftar ini hanya memuat indikator soal PSAS PAI Kelas XII Semester Ganjil 2026. Tidak
              dicampur dengan rangkuman materi atau pembahasan.
            </p>
          </div>
          <Link to="/subjects/pai-xii/indicators" className="btn btn-primary no-underline">
            Lihat 40 indikator <IconArrowRight width={18} height={18} />
          </Link>
        </div>
      </section>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section>
          <h2 className="text-2xl font-bold text-ink">Topik materi</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {subject.topics.map((topic) => (
              <HubTopicCard key={topic.slug} subject={subject} topic={topic} />
            ))}
          </div>
        </section>
        <aside className="card h-fit p-5">
          <h2 className="text-lg font-bold text-ink">Mulai latihan</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tiga paket mencakup indikator yang sama dengan soal berbeda.
          </p>
          <Link to="/latihan" className="btn btn-primary mt-4 w-full no-underline">
            Pilih paket <IconArrowRight width={18} height={18} />
          </Link>
        </aside>
      </div>
    </Page>
  );
}

function GenericSubjectPage({ subject }: { subject: SubjectModule }): ReactElement {
  return (
    <Page>
      <Link to="/subjects" className="text-sm font-semibold text-primary-hover underline">
        ← Direktori mata pelajaran
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-primary">
          {subject.grade} · {subject.semester}
        </p>
        <h1 className="mt-1 max-w-3xl text-3xl font-bold text-ink">{subject.name}</h1>
        <p className="mt-3 max-w-2xl text-muted">{subject.description}</p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Indikator" value={`${subject.indicatorCount}`} tone="primary" />
        <Stat label="Soal per paket" value={`${subject.questions.A.length}`} tone="success" />
        <Stat label="Paket latihan" value={`${subject.packageIds.length}`} tone="warning" />
      </div>
      <section
        className="mt-8 rounded-2xl border border-primary/20 bg-soft-violet p-5 sm:p-6"
        aria-labelledby={`${subject.subjectId}-indicator-heading`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">Dokumen kisi-kisi</p>
            <h2
              id={`${subject.subjectId}-indicator-heading`}
              className="mt-1 text-xl font-bold text-ink"
            >
              Indikator soal PSAS {subject.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Gunakan tabel indikator sebagai peta belajar sebelum mengerjakan paket latihan.
            </p>
          </div>
          <Link
            to={`/subjects/${subject.subjectId}/indicators`}
            className="btn btn-primary no-underline"
          >
            Lihat {subject.indicatorCount} indikator <IconArrowRight width={18} height={18} />
          </Link>
        </div>
      </section>
      <section className="mt-8" aria-labelledby="generic-topics-heading">
        <h2 id="generic-topics-heading" className="text-2xl font-bold text-ink">
          Materi per topik
        </h2>
        <p className="mt-1 text-sm text-muted">
          Setiap topik memiliki halaman belajar sendiri dengan tabel, contoh, dan rumus bila
          tersedia.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subject.topics.map((topic) => (
            <HubTopicCard key={topic.slug} subject={subject} topic={topic} />
          ))}
        </div>
      </section>
    </Page>
  );
}

function IndicatorsPage({ subjectId }: { subjectId: string }): ReactElement {
  const subject = getSubjectModule(subjectId);
  if (!subject) return <NotFoundPage message="Indikator mata pelajaran tidak ditemukan." />;
  const indicators = getExamIndicators(subject);
  const isPai = subject.subjectId === 'pai-xii';
  return (
    <Page narrow>
      <Link
        to={`/subjects/${subject.subjectId}`}
        className="text-sm font-semibold text-primary-hover underline"
      >
        ← Kembali ke mata pelajaran
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-primary">
          {subject.name} · {subject.grade} · {subject.academicYear}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Indikator soal PSAS</h1>
        <p className="mt-3 max-w-3xl text-muted">
          Daftar indikator dari dokumen kisi-kisi. Halaman ini hanya menjadi referensi indikator,
          tanpa menambahkan materi, kunci jawaban, atau pembahasan.
        </p>
      </header>
      <div className="mt-7 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
        <table className="min-w-[760px] w-full border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th scope="col" className="w-16 px-4 py-3 font-bold">
                No.
              </th>
              {isPai && (
                <th scope="col" className="w-64 px-4 py-3 font-bold">
                  Kompetensi / materi
                </th>
              )}
              <th scope="col" className="px-4 py-3 font-bold">
                {isPai ? 'Indikator soal' : 'Indikator / fokus kisi-kisi'}
              </th>
              {!isPai && (
                <th scope="col" className="w-28 px-4 py-3 font-bold">
                  Level
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {indicators.map((item) => (
              <tr key={item.number} className="align-top odd:bg-surface even:bg-canvas/70">
                <td className="border-b border-line px-4 py-4 text-center font-bold text-primary">
                  {item.number}
                </td>
                {isPai && (
                  <td className="border-b border-line px-4 py-4 font-semibold leading-relaxed text-ink">
                    {item.competency}
                  </td>
                )}
                <td className="border-b border-line px-4 py-4 leading-relaxed text-ink">
                  {item.indicator}
                </td>
                {!isPai && (
                  <td className="border-b border-line px-4 py-4 font-semibold text-primary">
                    {item.cognitiveLevel || '—'}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Sumber: dokumen kisi-kisi PSAS mata pelajaran yang digunakan dalam proyek. Jumlah indikator
        mengikuti dokumen sumber: {indicators.length} indikator.
      </p>
    </Page>
  );
}

function HubTopicCard({
  subject,
  topic,
}: {
  subject: SubjectModule;
  topic: SubjectModule['topics'][number];
}): ReactElement {
  return (
    <article className="card flex flex-col gap-3 p-5">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-cyan text-ink"
        >
          <IconBook width={18} height={18} />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug text-ink">{topic.title}</h3>
          <p className="mt-1 text-xs font-medium text-muted">{topic.indicatorLabel}</p>
        </div>
      </div>
      {topic.indicatorLabel.includes('Sumber tambahan') && (
        <span className="w-fit rounded-full border border-cyan bg-soft-cyan px-2.5 py-0.5 text-xs font-bold text-ink">
          Sumber tambahan
        </span>
      )}
      <p className="flex-1 text-sm leading-relaxed text-muted">{topic.summary}</p>
      <Link
        to={`/subjects/${subject.subjectId}/material/${topic.slug}`}
        className="btn btn-secondary w-full no-underline"
      >
        Pelajari topik <IconArrowRight width={18} height={18} />
      </Link>
    </article>
  );
}

function HubTopicDetailPage({
  subjectId,
  topicSlug,
}: {
  subjectId: string;
  topicSlug: string;
}): ReactElement {
  const subject = getSubjectModule(subjectId);
  const topic = subject?.topics.find((item) => item.slug === topicSlug);
  if (!subject || !topic) return <NotFoundPage message="Topik materi tidak ditemukan." />;
  return (
    <Page narrow>
      <Link
        to={`/subjects/${subject.subjectId}`}
        className="text-sm font-semibold text-primary-hover underline"
      >
        ← Kembali ke {subject.name}
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-primary">
          {subject.name} · {topic.indicatorLabel}
        </p>
        <h1 className="mt-1 text-3xl font-bold leading-tight text-ink">{topic.title}</h1>
        <p className="mt-3 text-muted">{topic.summary}</p>
      </header>
      {topic.slug === 'pai-al-maidah-32' && <QuranAyahCard />}
      <div className="mt-8">
        <MarkdownDocument source={topic.markdown} />
      </div>
    </Page>
  );
}

export function MaterialDetailPage({ slug }: { slug: string }): ReactElement {
  const topic = getMateriTopic(slug);
  const { bank } = useApp();
  if (!topic) return <NotFoundPage />;
  return (
    <Page narrow>
      <Link to="/materi" className="text-sm font-semibold text-primary-hover underline">
        ← Kembali ke materi
      </Link>
      <header className="mt-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft-cyan text-ink">
            <IconBook />
          </span>
          <div>
            <p className="text-sm font-semibold text-primary">
              Indikator {topic.indicatorRange[0]}–{topic.indicatorRange[1]}
            </p>
            <h1 className="mt-1 text-2xl font-bold leading-tight text-ink sm:text-3xl">
              {topic.title}
            </h1>
          </div>
        </div>
        <p className="mt-5 text-base leading-relaxed text-muted">{topic.summary}</p>
        {topic.externalSource && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-cyan/40 bg-soft-cyan p-4 text-sm text-ink">
            <IconInfo className="mt-0.5 shrink-0 text-cyan" />
            <p>
              <strong>Sumber tambahan.</strong> Sebagian indikator topik ini menggunakan sumber
              eksternal karena tidak tercakup memadai dalam buku PAI XI–XII yang diunggah.
            </p>
          </div>
        )}
      </header>
      {topic.slug === 'memelihara-kehidupan' && <QuranAyahCard />}
      <article className="mt-8 space-y-10">
        {topic.sections.map((section, index) => (
          <section
            key={`${topic.slug}-${index}`}
            className="border-b border-line pb-8 last:border-b-0"
          >
            {section.heading && <MaterialSectionHeading section={section} />}
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-[1.02rem] leading-[1.8] text-ink">
                {paragraph}
              </p>
            ))}
            {section.points && (
              <ul className="mt-4 space-y-3">
                {section.points.map((point) => (
                  <li
                    key={point.text}
                    className="relative rounded-xl border border-line bg-surface p-4 pl-5 text-[0.98rem] leading-relaxed text-ink shadow-sm before:absolute before:inset-y-4 before:left-0 before:w-1 before:rounded-full before:bg-primary"
                  >
                    <strong className="text-primary-hover">
                      {point.label ? `${point.label}: ` : ''}
                    </strong>
                    {point.text}
                  </li>
                ))}
              </ul>
            )}
            {section.ordered && (
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-[1.02rem] leading-[1.75] text-ink marker:font-bold marker:text-primary">
                {section.ordered.map((item) => (
                  <li key={item} className="pl-2">
                    {item}
                  </li>
                ))}
              </ol>
            )}
            {section.tables?.map((table, tableIndex) => (
              <MaterialTable key={`${topic.slug}-${index}-${tableIndex}`} table={table} />
            ))}
            {section.callouts?.map((callout) => (
              <aside
                key={callout}
                className="mt-4 rounded-xl border-l-4 border-cyan bg-soft-cyan px-4 py-3 text-[0.98rem] leading-relaxed text-ink"
              >
                <strong className="text-primary-hover">Catatan: </strong>
                {callout}
              </aside>
            ))}
            {section.note && (
              <aside className="mt-4 rounded-xl border-l-4 border-primary bg-soft-violet p-4 text-sm leading-relaxed text-ink">
                <strong>{section.note.label}.</strong> {section.note.text}
              </aside>
            )}
          </section>
        ))}
        {topic.note && (
          <aside className="rounded-xl border border-line bg-canvas p-4 text-sm leading-relaxed text-ink">
            <strong>{topic.note.label}.</strong> {topic.note.text}
          </aside>
        )}
      </article>
      <SourcesList ids={topic.sourceIds} bankSources={bank.sources} />
    </Page>
  );
}

function QuranAyahCard(): ReactElement {
  return (
    <figure className="mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-surface shadow-sm">
      <div className="border-b border-primary/10 bg-soft-violet px-5 py-4 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Ayat utama</p>
        <h2 className="mt-1 text-lg font-bold text-ink">{AL_MAIDAH_5_32.reference}</h2>
      </div>
      <div className="px-5 py-7 sm:px-8 sm:py-9">
        <p lang="ar" dir="rtl" className="quran-text text-center text-ink">
          {AL_MAIDAH_5_32.arabic}
        </p>
        <figcaption className="mt-7 rounded-xl border border-line bg-canvas px-4 py-4 text-[1rem] leading-[1.8] text-ink sm:px-5">
          <span className="font-bold text-primary-hover">Artinya: </span>
          {AL_MAIDAH_5_32.translation}
        </figcaption>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Teks dan terjemah dirujuk dari{' '}
          <a
            href={AL_MAIDAH_5_32.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary-hover underline"
          >
            Qur’an Kemenag
          </a>
          . Gunakan blok ini untuk memahami pesan ayat; pembahasan fikih tetap mengikuti batas
          materi yang ditetapkan sumber proyek.
        </p>
      </div>
    </figure>
  );
}

function MaterialSectionHeading({ section }: { section: MateriSection }): ReactElement {
  const match = section.heading?.match(/^(\d+)\.\s+(.+)$/);
  if (section.level === 3 || !match) {
    return (
      <h3 className="mt-5 text-lg font-bold leading-snug text-primary-hover">{section.heading}</h3>
    );
  }
  return (
    <div className="mt-2 flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-violet text-sm font-bold text-primary">
        {match[1]}
      </span>
      <h2 className="text-xl font-bold leading-snug text-ink sm:text-2xl">{match[2]}</h2>
    </div>
  );
}

function MaterialTable({ table }: { table: MateriTable }): ReactElement {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-soft-violet text-ink">
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col" className="border-b border-line px-4 py-3 font-bold">
                <RichText text={header} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr
              key={`${rowIndex}-${row.join('|')}`}
              className="align-top odd:bg-surface even:bg-canvas/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className="border-b border-line px-4 py-3 leading-relaxed text-ink last:border-b-0"
                >
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SourcesList({
  ids,
  bankSources,
}: {
  ids: string[];
  bankSources: Record<string, SourceInfo>;
}): ReactElement {
  return (
    <section className="mt-10 border-t border-line pt-6" aria-labelledby="sources-heading">
      <h2 id="sources-heading" className="text-lg font-bold text-ink">
        Sumber
      </h2>
      <ul className="mt-3 space-y-3">
        {ids.map((id) => {
          const source = bankSources[id];
          return (
            <li key={id} className="rounded-xl border border-line bg-surface p-4 text-sm">
              <p className="font-semibold text-ink">{source?.title ?? id}</p>
              {source && (
                <p className="mt-1 text-muted">
                  {source.authors} · {source.year} · {source.publisher}
                </p>
              )}
              {source?.url && (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block break-all text-primary-hover underline"
                >
                  Buka sumber
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function PracticeDirectoryPage(): ReactElement {
  return (
    <Page>
      <header>
        <p className="text-sm font-semibold text-primary">Latihan mandiri</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Pilih mata pelajaran</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Pilih mata pelajaran terlebih dahulu. Setelah itu tersedia lima card paket: A, B, C, MOTS,
          dan HOTS.
        </p>
      </header>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {SUBJECT_MODULES.map((subject) => (
          <article key={subject.subjectId} className="card flex flex-col p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              {subject.indicatorCount} indikator · {subject.packageIds.length} paket
            </p>
            <h2 className="mt-2 text-xl font-bold text-ink">{subject.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{subject.description}</p>
            <Link
              to={`/latihan/${subject.subjectId}`}
              className="btn btn-primary mt-5 w-full no-underline"
            >
              Lihat paket latihan <IconArrowRight width={18} height={18} />
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-line bg-soft-violet p-4 text-sm text-ink">
        <strong>Catatan:</strong> urutan soal mengikuti bank soal. Tidak ada timer yang aktif secara
        default.
      </div>
    </Page>
  );
}

function PracticeSubjectPage({ subjectId }: { subjectId: string }): ReactElement {
  const subject = getSubjectModule(subjectId);
  if (!subject) return <NotFoundPage message="Mata pelajaran latihan tidak ditemukan." />;
  return (
    <Page>
      <Link to="/latihan" className="text-sm font-semibold text-primary-hover underline">
        ← Kembali ke pilihan mata pelajaran
      </Link>
      <header className="mt-6">
        <p className="text-sm font-semibold text-primary">Latihan mandiri · {subject.name}</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Pilih paket latihan</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Semua paket menguji indikator yang sama dengan konteks berbeda. MOTS berwarna kuning,
          sedangkan HOTS berwarna merah.
        </p>
      </header>
      <div className="mt-8">
        <SubjectPracticePanel subject={subject} />
      </div>
    </Page>
  );
}

function PracticePage({
  subjectId,
  pkg,
  attemptId,
}: {
  subjectId: string;
  pkg: PackageId;
  attemptId?: string;
}): ReactElement {
  const { store } = useApp();
  const questions = getHubQuestions(subjectId, pkg);
  const subject = getSubjectModule(subjectId);
  const initial = attemptId ? store.getAttempt(attemptId) : store.getInProgress(pkg, subjectId);
  const [attempt, setAttempt] = useState<Attempt>(
    () => initial ?? createAttempt(pkg, questions, new Date(), subjectId),
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { navigate } = useRouter();
  const currentIndex = Math.min(attempt.currentIndex, Math.max(questions.length - 1, 0));
  const question = questions[currentIndex];
  const currentStimulus = subject?.stimuli?.find(
    (stimulus) =>
      stimulus.packageId === pkg && stimulus.questionNumbers.includes(question?.indicator_id ?? -1),
  );
  const answered = countAnswered(attempt, questions);

  useEffect(() => {
    store.saveAttempt(attempt);
  }, [attempt, store]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  if (!question) return <NotFoundPage />;
  const update = (next: Attempt): void => {
    setAttempt(next);
    store.saveAttempt(next);
  };
  const jump = (index: number): void => {
    update(goToQuestion(attempt, index, questions.length));
    setMobileNavOpen(false);
  };
  const move = (delta: number): void =>
    jump(Math.min(Math.max(0, currentIndex + delta), questions.length - 1));
  const submit = (): void => {
    const submitted = submitAttempt(attempt, questions);
    update(submitted);
    setConfirmOpen(false);
    navigate(`/hasil/${submitted.id}`);
  };

  return (
    <Page>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to={`/subjects/${subjectId}`}
            className="text-sm font-semibold text-primary-hover underline"
          >
            ← Kembali ke mata pelajaran
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-ink">Paket {pkg}</h1>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-ink">
            {answered} dari {questions.length} terjawab
          </p>
          <p className="text-xs text-muted">Timer tidak aktif</p>
        </div>
      </div>
      <div
        className="mt-5 h-2 overflow-hidden rounded-full bg-line"
        aria-label={`Progres ${answered} dari ${questions.length}`}
      >
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${(answered / questions.length) * 100}%` }}
        />
      </div>
      <div className="mt-6 lg:hidden">
        <button
          type="button"
          className="btn btn-secondary w-full"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <IconGrid width={18} height={18} />
          {mobileNavOpen ? 'Tutup daftar soal' : 'Buka daftar soal'}
        </button>
        {mobileNavOpen && (
          <div className="card mt-3 p-4">
            <QuestionNavigator
              questions={questions}
              attempt={attempt}
              currentIndex={currentIndex}
              onJump={jump}
            />
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="card p-5 sm:p-8" aria-labelledby="question-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-primary">
              Soal {currentIndex + 1} dari {questions.length}
            </p>
            <button
              type="button"
              onClick={() => update(toggleMark(attempt, question.id))}
              className={`btn min-h-10 px-3 text-sm ${isMarked(attempt, question.id) ? 'border-warning bg-amber-50 text-warning' : 'btn-secondary'}`}
              aria-pressed={isMarked(attempt, question.id)}
            >
              {isMarked(attempt, question.id) ? 'Ditandai' : 'Tandai untuk ditinjau'}
            </button>
          </div>
          {currentStimulus && <QuestionStimulusCard stimulus={currentStimulus} packageId={pkg} />}
          <h2
            id="question-heading"
            className="mt-6 text-lg font-semibold leading-relaxed text-ink sm:text-xl"
          >
            <RichText text={question.question} />
          </h2>
          {question.type === 'multiple_choice' ? (
            <MultipleOptionList
              question={question}
              selected={(() => {
                const value = attempt.answers[question.id];
                return Array.isArray(value) ? value : [];
              })()}
              onToggle={(option: OptionId) => {
                const value = attempt.answers[question.id];
                const current: OptionId[] = Array.isArray(value) ? value : [];
                const next = current.includes(option)
                  ? current.filter((id) => id !== option)
                  : [...current, option];
                update(setAnswer(attempt, question.id, next.length > 0 ? next : null));
              }}
            />
          ) : (
            <OptionList
              question={question}
              selected={(() => {
                const value = attempt.answers[question.id];
                return Array.isArray(value) ? null : (value ?? null);
              })()}
              onSelect={(option: OptionId) => update(setAnswer(attempt, question.id, option))}
            />
          )}
          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-line pt-5">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => move(-1)}
              disabled={currentIndex === 0}
            >
              <IconChevronLeft width={18} height={18} />
              Sebelumnya
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => move(1)}
              disabled={currentIndex === questions.length - 1}
            >
              Berikutnya
              <IconChevronRight width={18} height={18} />
            </button>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              className="btn btn-primary w-full sm:w-auto"
              onClick={() => setConfirmOpen(true)}
            >
              {answered === questions.length ? 'Kumpulkan latihan' : 'Kumpulkan sekarang'}
              <IconCheck width={18} height={18} />
            </button>
          </div>
        </section>
        <aside className="card hidden h-fit p-5 lg:block">
          <h2 className="text-base font-bold text-ink">Daftar soal</h2>
          <p className="mt-1 text-sm text-muted">Pilih nomor untuk berpindah.</p>
          <div className="mt-4">
            <QuestionNavigator
              questions={questions}
              attempt={attempt}
              currentIndex={currentIndex}
              onJump={jump}
            />
          </div>
        </aside>
      </div>
      <ConfirmSubmitDialog
        open={confirmOpen}
        answered={answered}
        total={questions.length}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={submit}
      />
    </Page>
  );
}

function ResultPage({ attemptId }: { attemptId: string }): ReactElement {
  const { store } = useApp();
  const { navigate } = useRouter();
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const attempt = store.getAttempt(attemptId);
  if (!attempt || attempt.status !== 'submitted' || !attempt.result)
    return <NotFoundPage message="Hasil latihan tidak ditemukan di browser ini." />;
  const subjectId = attempt.subjectId ?? 'pai-xii';
  const questions = getHubQuestions(subjectId, attempt.package);
  const visibleReviews = questions
    .map((question, index) => ({
      question,
      index,
      outcome: attempt.result?.outcomes[index],
    }))
    .filter(({ outcome }) => reviewFilter === 'all' || outcome?.status === reviewFilter);
  const retake = (): void => {
    const next = createAttempt(attempt.package, questions, new Date(), subjectId);
    store.saveAttempt(next);
    navigate(
      subjectId === 'pai-xii'
        ? `/latihan/${attempt.package}/${next.id}`
        : `/subjects/${subjectId}/practice/${attempt.package}/${next.id}`,
    );
  };
  return (
    <Page narrow>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link to="/latihan" className="text-sm font-semibold text-primary-hover underline">
            ← Semua paket
          </Link>
          <p className="mt-5 text-sm font-semibold text-primary">Hasil latihan</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Paket {attempt.package}</h1>
          <p className="mt-2 text-sm text-muted">
            Dikumpulkan {formatDateTime(attempt.submittedAt ?? attempt.updatedAt)}
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={retake}>
          <IconRefresh width={18} height={18} />
          Ulangi paket
        </button>
      </div>
      <section className="mt-7 grid gap-3 sm:grid-cols-4" aria-label="Ringkasan hasil">
        <Stat label="Nilai" value={formatPercentage(attempt.result.percentage)} tone="primary" />
        <Stat label="Benar" value={`${attempt.result.correct}`} tone="success" />
        <Stat label="Salah" value={`${attempt.result.incorrect}`} tone="error" />
        <Stat label="Kosong" value={`${attempt.result.unanswered}`} tone="warning" />
      </section>
      <div className="mt-8 rounded-xl border border-line bg-soft-violet p-4 text-sm text-ink">
        <strong>
          {attempt.result.correct} dari {attempt.result.total} soal benar.
        </strong>{' '}
        Jawaban kosong dihitung tidak benar, tetapi dipisahkan dari jawaban salah untuk membantu
        evaluasi.
      </div>
      <section className="mt-8" aria-labelledby="review-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="review-heading" className="text-2xl font-bold text-ink">
              Pembahasan per soal
            </h2>
            <p className="mt-1 text-sm text-muted">
              Pilih status untuk meninjau bagian yang paling kamu butuhkan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter pembahasan">
            {(
              [
                ['all', 'Semua', attempt.result.total],
                ['correct', 'Benar', attempt.result.correct],
                ['incorrect', 'Salah', attempt.result.incorrect],
                ['unanswered', 'Kosong', attempt.result.unanswered],
              ] as const
            ).map(([filter, label, count]) => (
              <button
                key={filter}
                type="button"
                className={`rounded-full border px-3 py-2 text-xs font-bold transition-colors ${reviewFilter === filter ? 'border-primary bg-soft-violet text-primary-hover' : 'border-line bg-surface text-muted hover:border-primary hover:text-primary-hover'}`}
                aria-pressed={reviewFilter === filter}
                onClick={() => setReviewFilter(filter)}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-4">
          {visibleReviews.map(({ question, outcome }) => (
            <ReviewCard
              key={question.id}
              question={question}
              outcome={outcome}
              selected={attempt.answers[question.id] ?? null}
            />
          ))}
          {visibleReviews.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-canvas p-5 text-sm text-muted">
              Tidak ada soal dalam filter ini.
            </div>
          )}
        </div>
      </section>
    </Page>
  );
}

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unanswered';

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'primary' | 'success' | 'error' | 'warning';
}): ReactElement {
  const colors = {
    primary: 'text-primary',
    success: 'text-success',
    error: 'text-error',
    warning: 'text-warning',
  };
  return (
    <div className="card p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${colors[tone]}`}>{value}</p>
    </div>
  );
}

function ReviewCard({
  question,
  outcome,
  selected,
}: {
  question: Question;
  outcome: QuestionOutcome | undefined;
  selected: QuestionAnswer | null;
}): ReactElement {
  const selectedIds = selected ? (Array.isArray(selected) ? selected : [selected]) : [];
  const correctIds = Array.isArray(question.answer) ? question.answer : [question.answer];
  const selectedText =
    selectedIds.length > 0
      ? selectedIds
          .map((id) => `${id}. ${question.options.find((option) => option.id === id)?.text ?? ''}`)
          .join('; ')
      : null;
  const correctText = correctIds
    .map((id) => `${id}. ${question.options.find((option) => option.id === id)?.text ?? ''}`)
    .join('; ');
  const status = outcome?.status ?? 'unanswered';
  const statusText = status === 'correct' ? 'Benar' : status === 'incorrect' ? 'Salah' : 'Kosong';
  return (
    <article className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-canvas px-4 py-3">
        <p className="text-sm font-bold text-ink">
          Soal {question.indicator_id} · {question.topic}
        </p>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${status === 'correct' ? 'bg-green-100 text-success' : status === 'incorrect' ? 'bg-red-100 text-error' : 'bg-amber-100 text-warning'}`}
        >
          {statusText}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="font-semibold leading-relaxed text-ink">
          <RichText text={question.question} />
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="inline font-semibold text-muted">Jawaban kamu: </dt>
            <dd className="inline text-ink">
              {selectedText ? <RichText text={selectedText} /> : 'Tidak dijawab'}
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-muted">Jawaban benar: </dt>
            <dd className="inline font-semibold text-success">
              <RichText text={correctText} />
            </dd>
          </div>
        </dl>
        <div className="mt-4 space-y-3">
          <div className="rounded-xl bg-soft-violet p-4 text-sm leading-relaxed text-ink">
            <p className="font-bold text-primary-hover">Pembahasan inti</p>
            <div className="mt-2">
              <ExplanationContent text={question.explanation} />
            </div>
          </div>
          {question.option_explanations && (
            <div className="rounded-xl border border-line bg-canvas p-4 text-sm leading-relaxed text-ink">
              <p className="font-bold text-ink">Alasan tiap opsi</p>
              <div className="mt-3 space-y-3">
                {question.options.map((option) => {
                  const explanation = question.option_explanations?.[option.id];
                  if (!explanation) return null;
                  const isCorrect = correctIds.includes(option.id);
                  return (
                    <div key={option.id} className="border-l-2 border-line pl-3">
                      <p className={`font-bold ${isCorrect ? 'text-success' : 'text-muted'}`}>
                        Opsi {option.id} · {isCorrect ? 'Jawaban benar' : 'Bukan jawaban benar'}
                      </p>
                      <p className="mt-1 text-muted">
                        <RichText text={explanation} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-xs text-muted">
          Topik: {question.topic} · Kesulitan: {question.difficulty} · Level kognitif:{' '}
          {question.cognitive_level}
        </p>
      </div>
    </article>
  );
}

function NotFoundPage({
  message = 'Halaman yang kamu cari tidak tersedia.',
}: {
  message?: string;
}): ReactElement {
  return (
    <Page>
      <section className="card mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-muted">{message}</p>
        <Link to="/" className="btn btn-primary mt-5 no-underline">
          Kembali ke beranda
        </Link>
      </section>
    </Page>
  );
}
