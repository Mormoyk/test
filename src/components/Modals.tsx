import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Search, Users, X } from 'lucide-react';
import {
  CLUB_LOGO_PATH,
  ELIGIBLE_COLLEGES,
  MATH_SEGMENTS,
  MathSegment,
} from '../data/clubData';

interface RegistrationModalProps {
  isOpen: boolean;
  initialSegmentId?: string;
  onClose: () => void;
}

export function RegistrationModal({
  isOpen,
  initialSegmentId,
  onClose,
}: RegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('Adamjee Cantonment College');
  const [rollOrId, setRollOrId] = useState('');
  const [grade, setGrade] = useState('Class XI · Science');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSegments, setSelectedSegments] = useState<string[]>(
    initialSegmentId ? [initialSegmentId] : ['individual-math-olympiad']
  );
  const [error, setError] = useState('');
  const [passCode, setPassCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialSegmentId) {
      setSelectedSegments((prev) =>
        prev.includes(initialSegmentId) ? prev : [...prev, initialSegmentId]
      );
    }
  }, [initialSegmentId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSegment = (id: string) => {
    setSelectedSegments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !institution.trim() || !rollOrId.trim() || !email.trim()) {
      setError('Please fill in your full name, institution, student roll/ID, and email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (selectedSegments.length === 0) {
      setError('Select at least one segment or club track.');
      return;
    }

    const hashSeed = `${fullName}-${rollOrId}`.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const code = `ACCMC-2026-${String(1000 + (hashSeed % 8999))}`;
    setPassCode(code);
  };

  const resetForm = () => {
    setPassCode(null);
    setError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sky-400/30 bg-[#061229] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration dialog"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-950/60 text-slate-300 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 pr-10">
          <img
            src={CLUB_LOGO_PATH}
            alt="ACCMC Logo"
            referrerPolicy="no-referrer"
            className="h-11 w-11 rounded-full object-contain ring-1 ring-sky-300/35"
          />
          <div>
            <h2 id="reg-modal-title" className="font-display text-xl font-bold text-white">
              ACCMC Membership &amp; Olympiad Registration
            </h2>
            <p className="text-xs text-sky-300">
              Adamjee Cantonment College Mathematics Club · 2026 Session
            </p>
          </div>
        </div>

        {passCode ? (
          <div className="mt-6 rounded-2xl border border-sky-400/30 bg-[#091c3e] p-6">
            <div className="flex items-center gap-2.5 text-emerald-300">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-base font-bold text-white">
                Registration Confirmed
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-sky-400/25 bg-[#050e21] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-400/15 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Verification Entry Pass ID
                </span>
                <span className="font-mono-nums text-lg font-bold text-white">{passCode}</span>
              </div>
              <dl className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-400">Participant</dt>
                  <dd className="font-semibold text-white">{fullName}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Institution</dt>
                  <dd className="font-semibold text-white">{institution}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Roll / Student ID</dt>
                  <dd className="font-mono-nums font-semibold text-white">{rollOrId}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Class / Division</dt>
                  <dd className="font-semibold text-white">{grade}</dd>
                </div>
              </dl>
              <div className="mt-3 border-t border-sky-400/15 pt-3 text-xs text-slate-300">
                <span className="text-slate-400">Registered Segments: </span>
                {MATH_SEGMENTS.filter((s) => selectedSegments.includes(s.id))
                  .map((s) => s.title)
                  .join(' · ')}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-sky-400/25 px-4 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-900/40"
              >
                Register Another Student
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#0d5191] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1565b3]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-name"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  Full Name *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Student full name"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-inst"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  College / School *
                </label>
                <input
                  id="reg-inst"
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-roll"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  College Roll / Student ID *
                </label>
                <input
                  id="reg-roll"
                  type="text"
                  value={rollOrId}
                  onChange={(e) => setRollOrId(e.target.value)}
                  placeholder="e.g., 261045"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 font-mono-nums text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-grade"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  Class &amp; Version *
                </label>
                <select
                  id="reg-grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  <option>Class XI · Science</option>
                  <option>Class XII · Science</option>
                  <option>Class XI · English Version</option>
                  <option>Class XII · English Version</option>
                  <option>A-Level Equivalent</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="mb-1 block text-xs font-semibold text-slate-200"
                >
                  Contact Phone (Optional)
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] px-3.5 py-2.5 font-mono-nums text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-slate-200">
                Select Segments &amp; Club Tracks *
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MATH_SEGMENTS.map((seg) => {
                  const checked = selectedSegments.includes(seg.id);
                  return (
                    <label
                      key={seg.id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                        checked
                          ? 'border-sky-400/60 bg-sky-900/40 text-white'
                          : 'border-sky-400/15 bg-[#040b1a] text-slate-300 hover:border-sky-400/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSegment(seg.id)}
                        className="h-4 w-4 rounded accent-[#0d5191]"
                      />
                      <span className="font-medium">{seg.title}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-amber-300" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-sky-400/20 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0d5191] px-5 py-2.5 text-xs font-semibold text-white ring-1 ring-sky-300/40 hover:bg-[#1565b3]"
              >
                Generate Entry Pass
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface SegmentDetailModalProps {
  segment: MathSegment | null;
  onClose: () => void;
  onRegisterForSegment: (segmentId: string) => void;
}

export function SegmentDetailModal({
  segment,
  onClose,
  onRegisterForSegment,
}: SegmentDetailModalProps) {
  useEffect(() => {
    if (!segment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [segment, onClose]);

  if (!segment) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="seg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sky-400/30 bg-[#061229] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close segment rules"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-950/60 text-slate-300 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
            <span>{segment.category}</span>
            <span aria-hidden="true" className="text-sky-400/50">·</span>
            <span>{segment.feeLabel}</span>
          </div>
          <h2 id="seg-modal-title" className="mt-2 font-display text-2xl font-bold text-white">
            {segment.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{segment.fullDesc}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-sky-400/20 bg-[#040c1d] p-4 text-xs sm:grid-cols-3">
          <div className="flex items-center gap-2 text-slate-200">
            <Calendar className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{segment.date}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <Users className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{segment.teamFormat}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
            <span className="truncate">{segment.venue}</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-sm font-bold text-sky-300">
              Core Syllabus &amp; Topics
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300 list-disc pl-4">
              {segment.syllabus.map((topic, i) => (
                <li key={i}>{topic}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-sky-300">
              Official Rules &amp; Format
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300 list-disc pl-4">
              {segment.rules.map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-sky-400/15 pt-5">
          <span className="text-xs text-slate-400">Eligibility: {segment.eligibility}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-sky-400/20 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRegisterForSegment(segment.id)}
              className="rounded-xl bg-[#0d5191] px-5 py-2.5 text-xs font-semibold text-white ring-1 ring-sky-300/35 hover:bg-[#1565b3]"
            >
              Register for Segment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InstitutesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InstitutesModal({ isOpen, onClose }: InstitutesModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = ELIGIBLE_COLLEGES.filter((college) =>
    college.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inst-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-hidden rounded-2xl border border-sky-400/30 bg-[#061229] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-sky-400/15 p-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close eligible institutions list"
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-950/60 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <h2 id="inst-modal-title" className="font-display text-xl font-bold text-white pr-8">
            Eligible Institutions (Class XI &amp; XII)
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Invited colleges and A-Level schools eligible for ACCMC Inter-College segments.
          </p>

          <div className="relative mt-4">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sky-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter institution name..."
              className="w-full rounded-xl border border-sky-400/20 bg-[#040b1a] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-slate-400 py-6">
              No matching institution found. Contact our Secretariat to request an invitation.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filtered.map((college) => (
                <li
                  key={college}
                  className="rounded-lg border border-sky-400/15 bg-[#091836] px-3.5 py-2.5 text-xs font-medium text-slate-200"
                >
                  {college}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
