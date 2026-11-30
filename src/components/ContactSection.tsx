import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setInstitution('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact-location"
      className="sec-band-navy border-t border-sky-400/10 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            Inquiries &amp; Campus Access
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Contact Us &amp; Campus Routes
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Send Us a Message Form */}
          <div className="rounded-2xl border border-sky-400/20 bg-[#08152e]/90 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white">Send Us a Message</h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Questions about team registration, institutional invitations, or weekly workshops? Write directly to the ACCMC Organizing Committee.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-950/35 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <h4 className="font-display text-base font-bold text-white">
                      Inquiry Received
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-emerald-100">
                      Thank you, <span className="font-semibold">{name}</span>. Our Executive Secretariat will reply to{' '}
                      <span className="font-mono-nums underline">{email}</span> within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 inline-flex items-center rounded-lg border border-emerald-400/35 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-900/40"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rafidul Islam"
                      className="w-full rounded-xl border border-sky-400/20 bg-[#050d20] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="w-full rounded-xl border border-sky-400/20 bg-[#050d20] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-inst"
                    className="mb-1.5 block text-xs font-semibold text-slate-200"
                  >
                    Institution &amp; Class (Optional)
                  </label>
                  <input
                    id="contact-inst"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g., Adamjee Cantonment College · Class XII"
                    className="w-full rounded-xl border border-sky-400/20 bg-[#050d20] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="mb-1.5 block text-xs font-semibold text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question about Math Olympiad rules, team registration, or weekly sessions..."
                    className="w-full rounded-xl border border-sky-400/20 bg-[#050d20] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-amber-300" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-xl bg-[#0d5191] px-5 py-3 text-sm font-semibold text-white ring-1 ring-sky-300/35 transition-colors hover:bg-[#1565b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Campus Location & Club Hours */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-400/20 bg-[#08152e]/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Adamjee Cantonment College
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Dhaka Cantonment, Dhaka-1206, Bangladesh
              </p>

              <div className="mt-6 space-y-5 border-t border-sky-400/15 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-semibold text-white">Campus Gates &amp; Entry</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Accessible via Shaheed Jahangir Gate (Airport Road) and Banani DOHS Gate. Inter-college participants must present their printed or mobile Verification Pass ID at Gate 1.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-semibold text-white">Weekly Club Hours</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Every Thursday · 1:45 PM – 3:30 PM
                      <br />
                      Mathematics Seminar Room, Science Academic Block
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-semibold text-white">Official Secretariat</div>
                    <p className="mt-1 text-xs text-sky-300">
                      mathclub@acc.edu.bd · acmathclub@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural Campus Card Visual */}
            <div className="mt-8 rounded-xl border border-sky-400/20 bg-gradient-to-br from-[#0a1d42] to-[#050e22] p-5">
              <div className="flex items-center justify-between text-xs text-sky-200">
                <span className="font-semibold">Dhaka Cantonment · 23.8169° N, 90.3995° E</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Nearest landmarks: Kurmitola General Hospital, Banani Rail Crossing, and Shaheed Bir Sreshtho Anwar Campus Road.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
