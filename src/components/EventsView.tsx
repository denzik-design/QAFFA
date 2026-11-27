import React, { useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Clock, MapPin, Music } from 'lucide-react';
import { QAFFA_BRAND, QAFFA_IMAGES, UPCOMING_EVENTS } from '../data/qaffaData';
import { ResilientImage } from './ResilientImage';

interface InquiryFormState {
  name: string;
  phone: string;
  eventType: string;
  guestCount: string;
  preferredDate: string;
  notes: string;
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  phone: '',
  eventType: 'Private Coffee Rave / DJ Session',
  guestCount: '40–60 guests',
  preferredDate: '',
  notes: '',
};

export const EventsView: React.FC = () => {
  const [formState, setFormState] = useState<InquiryFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryFormState | null>(null);

  const featuredEvent = UPCOMING_EVENTS.find((ev) => ev.featured) || UPCOMING_EVENTS[0];
  const otherEvents = UPCOMING_EVENTS.filter((ev) => ev.id !== featuredEvent.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) {
      setFormError('Please provide your name and WhatsApp / phone number so our events team can reach you.');
      return;
    }
    setFormError(null);
    setSubmittedInquiry({ ...formState });
  };

  const buildInquiryWhatsAppUrl = (data: InquiryFormState) => {
    const message = [
      `Hi QAFFA Events Team,`,
      `I would like to inquire about a private community booking:`,
      `- Name: ${data.name}`,
      `- Phone: ${data.phone}`,
      `- Format: ${data.eventType}`,
      `- Guests: ${data.guestCount}`,
      data.preferredDate ? `- Preferred Date: ${data.preferredDate}` : null,
      data.notes ? `- Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `${QAFFA_BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="bg-[#1E201D] text-[#F7F5F0] min-h-screen">
      {/* Dark-Mode Featured Event Hero */}
      <section className="relative overflow-hidden border-b border-[#F7F5F0]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#E5B87B] tracking-wide">
                  After-Hours Series <span aria-hidden="true">·</span> DHA Phase 8, Lahore
                </p>
                <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0] leading-[1.08]">
                  Coffee Raves &amp; QAFFA Baithak
                </h1>
                <p className="mt-5 text-base text-[#F7F5F0]/78 leading-relaxed max-w-xl">
                  When daytime pours wind down, our travertine espresso bar becomes an
                  intimate sound room. Live DJs, acoustic Baithaks, specialty cold brew
                  tonics, and zero-alcohol energy until 2:00 AM.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#F7F5F0]/12">
                <p className="text-xs font-medium text-[#E5B87B]">
                  Next Headliner <span aria-hidden="true">·</span> {featuredEvent.dateLabel}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                  {featuredEvent.title}
                </h2>
                <p className="mt-3 text-sm text-[#F7F5F0]/75 leading-relaxed">
                  {featuredEvent.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F7F5F0]/75 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#E5B87B]" />
                    {featuredEvent.timeRange}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#E5B87B]" />
                    {featuredEvent.venueArea}
                  </span>
                  <span className="font-semibold text-[#E5B87B]">
                    PKR {featuredEvent.ticketPricePkr.toLocaleString('en-PK')} / Pass
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={QAFFA_BRAND.ticketwalaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#E5B87B] text-[#1E201D] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 hover:bg-[#F0CFA0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B]"
                  >
                    Book Tickets on Ticketwala
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#private-booking"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[#F7F5F0]/20 text-[#F7F5F0] text-sm font-medium whitespace-nowrap shrink-0 hover:border-[#E5B87B] hover:text-[#E5B87B] transition-colors duration-150"
                  >
                    Host a Private Session
                  </a>
                </div>
              </div>
            </div>

            {/* Event Visual Frame */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-full rounded-xl overflow-hidden border border-[#F7F5F0]/12 bg-[#262925]">
                <ResilientImage
                  src={QAFFA_IMAGES.coffeeRave}
                  alt="DJ performing behind QAFFA stone espresso bar during a late-night Coffee Rave"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E201D]/90 via-transparent to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                  <p className="text-xs font-medium text-[#E5B87B]">
                    Featured Lineup
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-[#F7F5F0]">
                    {featuredEvent.lineup.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Lineup & Sessions */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#F7F5F0]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#F7F5F0]/10">
          <div>
            <p className="text-xs font-medium text-[#E5B87B] tracking-wide">
              Upcoming Calendar
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F7F5F0]">
              More Sessions on Broadway
            </h2>
          </div>
          <a
            href={QAFFA_BRAND.ticketwalaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5B87B] hover:text-[#F0CFA0] transition-colors whitespace-nowrap shrink-0"
          >
            All Passes on Ticketwala
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {otherEvents.map((event) => (
            <article
              key={event.id}
              className="bg-[#262925] rounded-xl border border-[#F7F5F0]/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#1E201D]">
                  <ResilientImage
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5B87B]">
                    <span>
                      {event.series} <span aria-hidden="true">·</span> {event.dateLabel}
                    </span>
                    <span className="font-semibold tabular-nums">
                      PKR {event.ticketPricePkr.toLocaleString('en-PK')}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F7F5F0]">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#F7F5F0]/75 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#F7F5F0]/10 space-y-2 text-xs text-[#F7F5F0]/75">
                    <div className="flex items-start gap-2">
                      <Music className="w-4 h-4 text-[#E5B87B] shrink-0 mt-0.5" />
                      <span>{event.lineup.join(' · ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#E5B87B] shrink-0" />
                      <span className="tabular-nums">
                        {event.timeRange} · {event.venueArea}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7">
                <a
                  href={event.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#E5B87B] text-[#1E201D] font-semibold text-sm hover:bg-[#F0CFA0] transition-colors duration-150"
                >
                  Book Tickets
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Private Community Booking Inquiry Form */}
      <section id="private-booking" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#E5B87B] tracking-wide">
              Community Space &amp; Pop-Ups
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F7F5F0]">
              Book QAFFA for Your Private Event
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
              Host brand pop-ups, album listening sessions, creative panels, or private
              after-hours Coffee Raves with a dedicated plant-based espresso &amp; matcha
              barista crew.
            </p>

            <div className="mt-8 pt-6 border-t border-[#F7F5F0]/12 space-y-3 text-sm text-[#F7F5F0]/80">
              <p>
                <span className="text-[#E5B87B] font-medium">Capacity:</span> Up to 90
                standing · 45 seated Baithak layout
              </p>
              <p>
                <span className="text-[#E5B87B] font-medium">Sound &amp; Lighting:</span>{' '}
                In-house Pioneer DJ setup, PA system &amp; warm tungsten rig
              </p>
              <p>
                <span className="text-[#E5B87B] font-medium">Direct Desk:</span>{' '}
                <a
                  href={QAFFA_BRAND.phoneHref}
                  className="underline decoration-[#E5B87B]/60 hover:text-[#E5B87B] tabular-nums"
                >
                  {QAFFA_BRAND.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#262925] rounded-xl border border-[#F7F5F0]/12 p-6 sm:p-8">
              {submittedInquiry ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-center gap-3 text-[#E5B87B]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h3 className="font-display text-2xl font-semibold text-[#F7F5F0]">
                      Booking Inquiry Received
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#F7F5F0]/80 leading-relaxed">
                    Thank you, <span className="text-[#F7F5F0] font-semibold">{submittedInquiry.name}</span>.
                    Our DHA Phase 8 events coordinator has logged your request for{' '}
                    <span className="text-[#E5B87B]">{submittedInquiry.eventType}</span>{' '}
                    ({submittedInquiry.guestCount}).
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildInquiryWhatsAppUrl(submittedInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#E5B87B] text-[#1E201D] font-semibold text-sm hover:bg-[#F0CFA0] transition-colors"
                    >
                      Send Directly on WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedInquiry(null);
                        setFormState(INITIAL_FORM);
                      }}
                      className="px-4 py-3 rounded-md border border-[#F7F5F0]/20 text-sm text-[#F7F5F0]/80 hover:text-[#F7F5F0] hover:border-[#F7F5F0]/40 transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-md bg-[#E5B87B]/15 border border-[#E5B87B]/40 text-sm text-[#F0CFA0]"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="e.g. Bilal Ahmed"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:outline-none focus:border-[#E5B87B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                      >
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder="03XX-XXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:outline-none focus:border-[#E5B87B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-type"
                        className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                      >
                        Event Format
                      </label>
                      <select
                        id="booking-type"
                        value={formState.eventType}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, eventType: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] focus:outline-none focus:border-[#E5B87B]"
                      >
                        <option value="Private Coffee Rave / DJ Session">
                          Private Coffee Rave / DJ Session
                        </option>
                        <option value="Acoustic Baithak / Listening Night">
                          Acoustic Baithak / Listening Night
                        </option>
                        <option value="Brand Pop-Up / Product Launch">
                          Brand Pop-Up / Product Launch
                        </option>
                        <option value="Creative Workshop / Community Meetup">
                          Creative Workshop / Community Meetup
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                      >
                        Expected Guests
                      </label>
                      <select
                        id="booking-guests"
                        value={formState.guestCount}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, guestCount: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] focus:outline-none focus:border-[#E5B87B]"
                      >
                        <option value="20–40 guests">20–40 guests</option>
                        <option value="40–60 guests">40–60 guests</option>
                        <option value="60–90 guests (Full Space)">
                          60–90 guests (Full Space)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={formState.preferredDate}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, preferredDate: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] focus:outline-none focus:border-[#E5B87B] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#F7F5F0]/80 mb-2"
                    >
                      Curation Notes (DJ, Custom Menu, Branding)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, notes: e.target.value }))
                      }
                      placeholder="Share your vision, timing preferences, or custom matcha / cold brew bar requests..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#1E201D] border border-[#F7F5F0]/15 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:outline-none focus:border-[#E5B87B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#E5B87B] text-[#1E201D] font-semibold text-sm hover:bg-[#F0CFA0] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B]"
                  >
                    Submit Booking Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
