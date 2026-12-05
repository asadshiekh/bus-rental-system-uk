import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  Globe,
  HelpCircle,
  LayoutDashboard,
  Mail,
  Plus,
  Search,
  Settings,
  Trash2,
  Truck,
} from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.jsx';
import {
  addFaqItem,
  BOOKING_STATUS_OPTIONS,
  deleteFaqItem,
  getArticlesCatalog,
  getBookingsList,
  getDestinationsCatalog,
  getEnquiriesList,
  getFaqsCatalog,
  getOverviewStatsGui,
  getServicesCatalog,
  getSiteContentCatalog,
  saveArticleItem,
  saveDestinationItem,
  saveServiceItem,
  updateBookingGui,
  updateEnquiryStatusGui,
  updateSiteContentItem,
} from '../lib/clientStore.js';
import { SEOHead } from '../components/seo/SEOHead.jsx';

const STATUS_STYLE = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  'Under Review': 'bg-blue-50 text-blue-800 border-blue-200',
  'Quotation Sent': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Confirmed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-red-50 text-red-800 border-red-200',
  Completed: 'bg-slate-100 text-slate-800 border-slate-200',
};

export function AdminPage() {
  const { refreshCatalog } = usePlatformCatalog();

  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(() => getOverviewStatsGui());
  const [bookings, setBookings] = useState(() => getBookingsList());
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [modalStatus, setModalStatus] = useState('Pending');
  const [modalAdminNotes, setModalAdminNotes] = useState('');

  const [enquiries, setEnquiries] = useState(() => getEnquiriesList());
  const [destinations, setDestinations] = useState(() => getDestinationsCatalog(true));
  const [services, setServices] = useState(() => getServicesCatalog(true));
  const [articles, setArticles] = useState(() => getArticlesCatalog(true));
  const [articleSearch, setArticleSearch] = useState('');
  const [faqs, setFaqs] = useState(() => getFaqsCatalog());
  const [siteContent, setSiteContent] = useState(() => getSiteContentCatalog());
  const [feedbackBanner, setFeedbackBanner] = useState(null);

  const [newFaqCategory, setNewFaqCategory] = useState('Bus Hire');
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');

  const loadDashboardData = useCallback(() => {
    setOverview(getOverviewStatsGui());
    setBookings(
      getBookingsList({ status: bookingStatusFilter, search: bookingSearch }),
    );
    setEnquiries(getEnquiriesList());
    setDestinations(getDestinationsCatalog(true));
    setServices(getServicesCatalog(true));
    setArticles(getArticlesCatalog(true));
    setFaqs(getFaqsCatalog());
    setSiteContent(getSiteContentCatalog());
  }, [bookingStatusFilter, bookingSearch]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleSaveBookingUpdate = (e) => {
    e.preventDefault();
    if (!selectedBooking) return;
    updateBookingGui(selectedBooking.id, modalStatus, modalAdminNotes);
    setSelectedBooking(null);
    setFeedbackBanner(`Updated ${selectedBooking.referenceCode} to ${modalStatus}.`);
    loadDashboardData();
  };

  const handleEnquiryStatus = (id, status) => {
    updateEnquiryStatusGui(id, status);
    setFeedbackBanner('Enquiry status updated.');
    loadDashboardData();
  };

  const handleSaveDestination = async (dest) => {
    saveDestinationItem(dest.slug, {
      name: dest.name,
      region: dest.region,
      tagline: dest.tagline,
      intro: dest.intro,
      seoTitle: dest.seoTitle,
      seoDescription: dest.seoDescription,
      active: dest.active,
    });
    setFeedbackBanner(`Saved ${dest.name} landing page.`);
    loadDashboardData();
    await refreshCatalog();
  };

  const handleSaveService = async (srv) => {
    saveServiceItem(srv.slug, {
      title: srv.title,
      shortSummary: srv.shortSummary,
      capacityRange: srv.capacityRange,
      intro: srv.intro,
      seoTitle: srv.seoTitle,
      seoDescription: srv.seoDescription,
      active: srv.active,
    });
    setFeedbackBanner(`Saved ${srv.title} service page.`);
    loadDashboardData();
    await refreshCatalog();
  };

  const handleCreateFaq = async (e) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    addFaqItem({
      category: newFaqCategory,
      question: newFaqQuestion,
      answer: newFaqAnswer,
    });
    setNewFaqQuestion('');
    setNewFaqAnswer('');
    setFeedbackBanner('Added new FAQ entry.');
    loadDashboardData();
    await refreshCatalog();
  };

  const handleDeleteFaq = async (id) => {
    deleteFaqItem(id);
    setFeedbackBanner('Deleted FAQ entry.');
    loadDashboardData();
    await refreshCatalog();
  };

  const handleSaveContentBlock = async (key, value) => {
    updateSiteContentItem(key, value);
    setFeedbackBanner(`Updated site content block "${key}".`);
    loadDashboardData();
    await refreshCatalog();
  };

  const handleSaveArticle = async (art) => {
    saveArticleItem(art.slug, {
      title: art.title,
      seoTitle: art.seoTitle,
      seoDescription: art.seoDescription,
      excerpt: art.excerpt,
      published: art.published,
    });
    setFeedbackBanner(`Saved SEO settings for "${art.title}".`);
    loadDashboardData();
    await refreshCatalog();
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Booking Requests', icon: FileText },
    { id: 'enquiries', label: 'Customer Enquiries', icon: Mail },
    { id: 'articles', label: `Articles (${articles.length})`, icon: BookOpen },
    { id: 'destinations', label: 'Destinations', icon: Globe },
    { id: 'services', label: 'Services', icon: Truck },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'content', label: 'Site Content', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEOHead
        title="Admin Dashboard | Albion Coachways"
        description="Operations administration dashboard GUI."
        canonicalPath="/admin"
        noIndex
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs text-slate-500">Operations Console · Browser GUI Preview Mode</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Booking &amp; Content Management
          </h1>
        </div>
        <span className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-lg w-fit">
          Changes save locally in this browser
        </span>
      </div>

      {feedbackBanner && (
        <div className="mt-4 px-4 py-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-medium text-blue-900 flex items-center justify-between">
          <span>{feedbackBanner}</span>
          <button type="button" onClick={() => setFeedbackBanner(null)} className="underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        <aside className="lg:col-span-3">
          <nav aria-label="Admin sections" className="bg-white border border-slate-200 rounded-xl p-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors text-left ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && overview && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Bookings', value: overview.totalBookings },
                  { label: 'Pending / Review', value: overview.pendingEnquiries },
                  { label: 'Confirmed', value: overview.confirmedBookings },
                  { label: 'Cancelled', value: overview.cancelledBookings },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Recent Booking Activity
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    View all bookings
                  </button>
                </div>

                {overview.recentBookings.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No quotation requests submitted yet. Submissions from the booking form will appear here immediately.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Reference</th>
                          <th className="px-4 py-3 font-semibold">Organiser</th>
                          <th className="px-4 py-3 font-semibold">Route</th>
                          <th className="px-4 py-3 font-semibold">Travel Date</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {overview.recentBookings.map((bk) => (
                          <tr
                            key={bk.id}
                            onClick={() => {
                              setSelectedBooking(bk);
                              setModalStatus(bk.status);
                              setModalAdminNotes(bk.adminNotes || '');
                            }}
                            className="hover:bg-slate-50 cursor-pointer"
                          >
                            <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                              {bk.referenceCode}
                            </td>
                            <td className="px-4 py-3 text-slate-700">{bk.fullName}</td>
                            <td className="px-4 py-3 text-slate-600">
                              {bk.pickupLocation} → {bk.destination}
                            </td>
                            <td className="px-4 py-3 text-slate-600 tabular-nums">{bk.pickupDate}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-block px-2 py-0.5 text-xs font-medium border rounded ${
                                  STATUS_STYLE[bk.status]
                                }`}
                              >
                                {bk.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="search"
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    placeholder="Search reference, customer name, email, or city..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <select
                  value={bookingStatusFilter}
                  onChange={(e) => setBookingStatusFilter(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  <option value="All">All Statuses</option>
                  {BOOKING_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {bookings.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  No booking records match the current filter.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">Ref</th>
                        <th className="px-3 py-2.5 font-semibold">Customer</th>
                        <th className="px-3 py-2.5 font-semibold">Route</th>
                        <th className="px-3 py-2.5 font-semibold">Pax</th>
                        <th className="px-3 py-2.5 font-semibold">Date</th>
                        <th className="px-3 py-2.5 font-semibold">Status</th>
                        <th className="px-3 py-2.5 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bookings.map((bk) => (
                        <tr key={bk.id} className="hover:bg-slate-50">
                          <td className="px-3 py-3 font-mono text-xs font-semibold">{bk.referenceCode}</td>
                          <td className="px-3 py-3">
                            <p className="font-medium text-slate-900">{bk.fullName}</p>
                            <p className="text-xs text-slate-500">{bk.email}</p>
                          </td>
                          <td className="px-3 py-3 text-xs text-slate-600">
                            {bk.pickupLocation} → {bk.destination}
                          </td>
                          <td className="px-3 py-3 tabular-nums">{bk.passengerCount}</td>
                          <td className="px-3 py-3 text-xs tabular-nums">{bk.pickupDate}</td>
                          <td className="px-3 py-3">
                            <span
                              className={`inline-block px-2 py-0.5 text-xs font-medium border rounded ${
                                STATUS_STYLE[bk.status]
                              }`}
                            >
                              {bk.status}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedBooking(bk);
                                setModalStatus(bk.status);
                                setModalAdminNotes(bk.adminNotes || '');
                              }}
                              className="text-xs font-semibold text-blue-700 hover:underline"
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Customer Contact Enquiries
              </h2>
              {enquiries.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No customer enquiries yet.</p>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="border border-slate-200 rounded-xl p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-semibold text-slate-900">
                          {enq.referenceCode} · {enq.fullName} ({enq.email})
                        </span>
                        <select
                          value={enq.status}
                          onChange={(e) => void handleEnquiryStatus(enq.id, e.target.value)}
                          className="px-2.5 py-1 text-xs border border-slate-200 rounded-md bg-white"
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </div>
                      <p className="text-sm font-semibold text-slate-800">{enq.subject}</p>
                      <p className="mt-1 text-sm text-slate-600 whitespace-pre-line">{enq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'articles' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-600 tabular-nums">
                  Managing {articles.length} SEO Articles
                </p>
                <div className="relative w-full sm:w-72">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={articleSearch}
                    onChange={(e) => setArticleSearch(e.target.value)}
                    placeholder="Filter articles by title or category..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>
              {articles
                .filter((a) => {
                  const q = articleSearch.trim().toLowerCase();
                  return (
                    !q ||
                    a.title.toLowerCase().includes(q) ||
                    a.category.toLowerCase().includes(q)
                  );
                })
                .map((art) => (
                  <ArticleEditorCard key={art.slug} article={art} onSave={handleSaveArticle} />
                ))}
            </div>
          )}

          {activeTab === 'destinations' && (
            <div className="space-y-4">
              {destinations.map((dest) => (
                <DestinationEditorCard
                  key={dest.slug}
                  destination={dest}
                  onSave={handleSaveDestination}
                />
              ))}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-4">
              {services.map((srv) => (
                <ServiceEditorCard key={srv.slug} service={srv} onSave={handleSaveService} />
              ))}
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateFaq}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-bold text-slate-900">Add New FAQ</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                    <input
                      type="text"
                      required
                      value={newFaqCategory}
                      onChange={(e) => setNewFaqCategory(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Question</label>
                    <input
                      type="text"
                      required
                      value={newFaqQuestion}
                      onChange={(e) => setNewFaqQuestion(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Answer</label>
                  <textarea
                    rows={3}
                    required
                    value={newFaqAnswer}
                    onChange={(e) => setNewFaqAnswer(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add FAQ
                </button>
              </form>

              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                {faqs.map((faq) => (
                  <div key={faq.id} className="p-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-blue-700 font-medium">{faq.category}</p>
                      <p className="font-semibold text-sm text-slate-900 mt-0.5">{faq.question}</p>
                      <p className="text-xs text-slate-600 mt-1">{faq.answer}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete FAQ ${faq.question}`}
                      onClick={() => void handleDeleteFaq(faq.id)}
                      className="p-2 text-slate-400 hover:text-red-600 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Website Copy &amp; Contact Settings
              </h2>
              {siteContent.map((block) => (
                <ContentBlockRow key={block.key} item={block} onSave={handleSaveContentBlock} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Manage booking ${selectedBooking.referenceCode}`}
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="font-mono text-xs text-blue-700 font-semibold">
                  {selectedBooking.referenceCode}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {selectedBooking.fullName}
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedBooking.email} · {selectedBooking.phoneCountryCode} {selectedBooking.phoneNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg"
              >
                Close
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 text-sm border-b border-slate-200">
              <div>
                <dt className="text-xs text-slate-500">Pickup</dt>
                <dd className="font-medium text-slate-900">{selectedBooking.pickupLocation}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Destination</dt>
                <dd className="font-medium text-slate-900">{selectedBooking.destination}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Outbound</dt>
                <dd className="tabular-nums">
                  {selectedBooking.pickupDate} at {selectedBooking.pickupTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Return</dt>
                <dd className="tabular-nums">
                  {selectedBooking.returnDate
                    ? `${selectedBooking.returnDate} ${selectedBooking.returnTime || ''}`
                    : 'One-way'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Passengers &amp; Coach</dt>
                <dd className="tabular-nums">
                  {selectedBooking.passengerCount} pax · {selectedBooking.vehicleType}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Luggage</dt>
                <dd>{selectedBooking.luggageRequirements}</dd>
              </div>
              {selectedBooking.additionalStops && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">Additional Stops</dt>
                  <dd className="whitespace-pre-line">{selectedBooking.additionalStops}</dd>
                </div>
              )}
              {selectedBooking.specialRequirements && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">Special Requirements</dt>
                  <dd>{selectedBooking.specialRequirements}</dd>
                </div>
              )}
              {selectedBooking.additionalNotes && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">Customer Notes</dt>
                  <dd className="whitespace-pre-line">{selectedBooking.additionalNotes}</dd>
                </div>
              )}
            </dl>

            <form onSubmit={handleSaveBookingUpdate} className="pt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Booking Workflow Status
                </label>
                <select
                  value={modalStatus}
                  onChange={(e) => setModalStatus(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {BOOKING_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Internal Operations / Quotation Notes
                </label>
                <textarea
                  rows={3}
                  value={modalAdminNotes}
                  onChange={(e) => setModalAdminNotes(e.target.value)}
                  placeholder="Record quoted price, operator partner, or driver hours note..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function DestinationEditorCard({ destination, onSave }) {
  const [draft, setDraft] = useState(destination);
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-slate-900">
          {draft.name} ({draft.region})
        </h3>
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={draft.active}
            onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
          />
          Published
        </label>
      </div>
      <input
        type="text"
        value={draft.tagline}
        onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
        aria-label={`${draft.name} tagline`}
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
      />
      <textarea
        rows={2}
        value={draft.intro}
        onChange={(e) => setDraft({ ...draft, intro: e.target.value })}
        aria-label={`${draft.name} introduction`}
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={draft.seoTitle}
          onChange={(e) => setDraft({ ...draft, seoTitle: e.target.value })}
          aria-label={`${draft.name} SEO title`}
          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
        />
        <input
          type="text"
          value={draft.seoDescription}
          onChange={(e) => setDraft({ ...draft, seoDescription: e.target.value })}
          aria-label={`${draft.name} SEO description`}
          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
        />
      </div>
      <button
        type="button"
        onClick={() => void onSave(draft)}
        className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
      >
        Save {draft.name}
      </button>
    </div>
  );
}

function ServiceEditorCard({ service, onSave }) {
  const [draft, setDraft] = useState(service);
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-slate-900">{draft.title}</h3>
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={draft.active}
            onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
          />
          Published
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={draft.capacityRange}
          onChange={(e) => setDraft({ ...draft, capacityRange: e.target.value })}
          aria-label={`${draft.title} capacity range`}
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
        />
        <input
          type="text"
          value={draft.shortSummary}
          onChange={(e) => setDraft({ ...draft, shortSummary: e.target.value })}
          aria-label={`${draft.title} short summary`}
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
        />
      </div>
      <textarea
        rows={2}
        value={draft.intro}
        onChange={(e) => setDraft({ ...draft, intro: e.target.value })}
        aria-label={`${draft.title} intro`}
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
      />
      <button
        type="button"
        onClick={() => void onSave(draft)}
        className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
      >
        Save {draft.title}
      </button>
    </div>
  );
}

function ContentBlockRow({ item, onSave }) {
  const [val, setVal] = useState(item.value);
  return (
    <div className="pb-4 border-b border-slate-100 last:border-b-0 space-y-2">
      <label className="block text-xs font-semibold text-slate-700">{item.label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg"
        />
      <button
        type="button"
        onClick={() => void onSave(item.key, val)}
        className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shrink-0"
      >
        Update
      </button>
    </div>
  </div>
  );
}

function ArticleEditorCard({ article, onSave }) {
  const [draft, setDraft] = useState(article);
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-700">{draft.category}</p>
          <h3 className="font-display text-base font-bold text-slate-900">{draft.title}</h3>
        </div>
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 shrink-0">
          <input
            type="checkbox"
            checked={draft.published !== false}
            onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
          />
          Published
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={draft.seoTitle}
          onChange={(e) => setDraft({ ...draft, seoTitle: e.target.value })}
          aria-label={`${draft.title} SEO title`}
          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
        />
        <input
          type="text"
          value={draft.seoDescription}
          onChange={(e) => setDraft({ ...draft, seoDescription: e.target.value })}
          aria-label={`${draft.title} SEO description`}
          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
        />
      </div>
      <button
        type="button"
        onClick={() => void onSave(draft)}
        className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
      >
        Save SEO Metadata
      </button>
    </div>
  );
}
