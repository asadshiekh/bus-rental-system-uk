import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, Phone } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function ContactPage() {
  const { siteContent } = usePlatformCatalog();
  const formLoadedAtRef = useRef<number>(Date.now());
  const [challengeNums] = useState(() => {
    const a = 2 + Math.floor(Math.random() * 5);
    const b = 3 + Math.floor(Math.random() * 6);
    return { a, b, expected: a + b };
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [challengeAnswer, setChallengeAnswer] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentRef, setSentRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          websiteUrl,
          formLoadedAt: formLoadedAtRef.current,
          challengeAnswer: Number(challengeAnswer),
          challengeExpected: challengeNums.expected,
        }),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Please check your message fields and try again.');
        return;
      }
      setSentRef(body.referenceCode);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setChallengeAnswer('');
    } catch {
      setError('Unable to send message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${window.location.origin}/contact` },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="Contact Our UK Operations Desk | Albion Coachways"
        description="Contact Albion Coachways for UK coach hire enquiries, multi-day tour itineraries, corporate accounts, and customer support."
        canonicalPath="/contact"
        structuredData={[breadcrumbSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
              Customer Support &amp; Dispatch
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Speak With Our UK Operations Desk
            </h1>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Have questions about multi-coach logistics, accessibility lifts, corporate invoicing, or European tour schedules? Send us a message and our planners will reply.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900">Telephone (Demonstration Placeholder)</p>
                <p className="text-slate-600 tabular-nums">
                  {siteContent.support_phone || '+44 (0) 20 7946 0192'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900">Operations Email</p>
                <p className="text-slate-600">
                  {siteContent.support_email || 'bookings@albioncoachways.co.uk'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900">Desk Hours</p>
                <p className="text-slate-600">
                  {siteContent.operating_hours ||
                    'Monday – Sunday, 07:00 – 22:00 GMT/BST (24/7 active trip dispatch support)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          {sentRef ? (
            <div className="py-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 mb-3" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Message Logged (<span className="font-mono">{sentRef}</span>)
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Thank you for contacting Albion Coachways. Your enquiry has been recorded in our operations queue and will be reviewed shortly.
              </p>
              <button
                type="button"
                onClick={() => setSentRef(null)}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Send a Customer Enquiry
              </h2>

              {error && (
                <div role="alert" className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Subject <span className="text-blue-700">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Corporate conference shuttle enquiry"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message <span className="text-blue-700">*</span>
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your group size, dates, or question..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
                <label htmlFor="contact-challenge" className="text-xs font-semibold text-slate-800">
                  Verification: What is {challengeNums.a} + {challengeNums.b}?{' '}
                  <span className="text-blue-700">*</span>
                </label>
                <input
                  id="contact-challenge"
                  type="number"
                  required
                  value={challengeAnswer}
                  onChange={(e) => setChallengeAnswer(e.target.value)}
                  className="w-24 px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 rounded-lg transition-colors"
              >
                {submitting ? 'Sending Message...' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
