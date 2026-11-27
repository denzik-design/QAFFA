import React, { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { QAFFA_BRAND } from '../data/qaffaData';

// DHA Phase 8 Commercial Broadway, Lahore initial camera center before live Places API lookup
const INITIAL_BROADWAY_CENTER = { lat: 31.4958, lng: 74.4445 };

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const QaffaMapContent: React.FC = () => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [pinPosition, setPinPosition] = useState<{ lat: number; lng: number }>(
    INITIAL_BROADWAY_CENTER
  );
  const [resolvedAddress, setResolvedAddress] = useState<string>(
    QAFFA_BRAND.address
  );
  const [directionsLink, setDirectionsLink] = useState<string>(
    QAFFA_BRAND.directionsUrl
  );
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLib || !map) return;

    let cancelled = false;

    const locateVenue = async () => {
      try {
        const { Place } = placesLib;
        const { places } = await Place.searchByText({
          textQuery:
            '153/3 Broadway Road, DHA Commercial Broadway, DHA Phase 8, Lahore',
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          region: 'PK',
          language: 'en',
        });

        if (cancelled) return;
        const matched = places?.[0];
        if (matched?.location) {
          const coords = {
            lat: matched.location.lat(),
            lng: matched.location.lng(),
          };
          setPinPosition(coords);
          map.panTo(coords);
          if (matched.formattedAddress) {
            setResolvedAddress(matched.formattedAddress);
          }
          if (matched.googleMapsURI) {
            setDirectionsLink(matched.googleMapsURI);
          }
        }
      } catch (err: unknown) {
        const msg = String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    locateVenue();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={pinPosition}
        title="QAFFA — 153/3 Broadway Road, DHA Phase 8, Lahore"
        onClick={() => setInfoOpen((open) => !open)}
      >
        <div className="flex flex-col items-center cursor-pointer">
          <div className="w-11 h-11 rounded-full bg-[#545E46] border-2 border-[#E5B87B] shadow-lg flex items-center justify-center overflow-hidden">
            <img
              src={QAFFA_BRAND.logoSrc}
              alt="QAFFA pin"
              referrerPolicy="no-referrer"
              className="w-9 h-9 object-contain"
            />
          </div>
          <div className="mt-1 px-2.5 py-0.5 rounded bg-[#1E201D]/95 border border-[#E5B87B]/50 text-[11px] font-display font-semibold tracking-wider text-[#E5B87B] shadow">
            QAFFA
          </div>
        </div>
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1E201D]">
            <p className="font-display font-bold text-sm tracking-wide text-[#545E46]">
              QAFFA — DHA Phase 8
            </p>
            <p className="mt-1 text-xs text-[#1E201D]/80 leading-snug">
              {resolvedAddress}
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-[#545E46] tabular-nums">
              {QAFFA_BRAND.hours}
            </p>
            <a
              href={directionsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#545E46] underline hover:text-[#1E201D]"
            >
              Open in Google Maps
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const VisitView: React.FC = () => {
  return (
    <div className="bg-[#F7F5F0] text-[#1E201D] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#545E46] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="text-xs sm:text-sm text-[#E5B87B] font-medium tracking-wide">
            Commercial Broadway <span aria-hidden="true">·</span> DHA Phase 8, Lahore
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
              Visit QAFFA
            </h1>
            <p className="text-sm sm:text-base text-[#F7F5F0]/80 max-w-md leading-relaxed">
              Drop in for morning single-origin espresso, afternoon matcha sessions, or
              late-night hangs until 2:00 AM every day of the week.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Details + Interactive Dark Google Map */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Contact Information Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-xl border border-[#1E201D]/10 p-7 sm:p-9">
            <div className="space-y-7">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1E201D]">
                  Find Us on Broadway Road
                </h2>
                <p className="mt-2 text-sm text-[#1E201D]/70 leading-relaxed">
                  Ample commercial parking right outside Commercial Broadway, DHA Phase 8.
                </p>
              </div>

              <div className="space-y-5 pt-5 border-t border-[#1E201D]/10">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#545E46] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#545E46]">Address</p>
                    <p className="mt-1 text-sm sm:text-[15px] text-[#1E201D] leading-snug">
                      {QAFFA_BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#545E46] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#545E46]">Opening Hours</p>
                    <p className="mt-1 text-sm sm:text-[15px] text-[#1E201D] tabular-nums">
                      {QAFFA_BRAND.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#545E46] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#545E46]">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={QAFFA_BRAND.phoneHref}
                      className="mt-1 inline-block text-sm sm:text-[15px] font-medium text-[#1E201D] hover:text-[#545E46] transition-colors tabular-nums"
                    >
                      {QAFFA_BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="w-5 h-5 text-[#545E46] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#545E46]">Instagram</p>
                    <a
                      href={QAFFA_BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm sm:text-[15px] font-medium text-[#1E201D] hover:text-[#545E46] transition-colors"
                    >
                      {QAFFA_BRAND.instagramHandle}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* One-Click Actions */}
            <div className="mt-8 pt-6 border-t border-[#1E201D]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={QAFFA_BRAND.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#545E46] text-[#F7F5F0] text-sm font-semibold hover:bg-[#434C37] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={QAFFA_BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#1E201D] text-[#E5B87B] text-sm font-semibold hover:bg-[#2E3526] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={QAFFA_BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#1E201D]/15 bg-[#F7F5F0] text-[#1E201D] text-sm font-semibold hover:border-[#545E46] hover:text-[#545E46] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                Order or Chat on WhatsApp ({QAFFA_BRAND.phoneLocal})
              </a>
            </div>
          </div>

          {/* Interactive Dark-Styled Google Map */}
          <div className="lg:col-span-7 flex flex-col rounded-xl overflow-hidden border border-[#1E201D]/15 bg-[#1E201D] min-h-[440px] lg:min-h-[540px]">
            {MAPS_API_KEY ? (
              <div className="w-full h-[440px] lg:h-full min-h-[440px]">
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['marker', 'places']}
                  language="en"
                  region="PK"
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    colorScheme="DARK"
                    defaultCenter={INITIAL_BROADWAY_CENTER}
                    defaultZoom={16}
                    gestureHandling="cooperative"
                    disableDefaultUI={false}
                    streetViewControl={false}
                    mapTypeControl={false}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <QaffaMapContent />
                  </GoogleMap>
                </APIProvider>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#F7F5F0]">
                <MapPin className="w-8 h-8 text-[#E5B87B] mb-3" />
                <p className="font-display text-lg font-semibold">
                  153/3 Broadway Road, DHA Phase 8, Lahore
                </p>
                <p className="mt-2 text-sm text-[#F7F5F0]/70 max-w-sm">
                  Interactive map requires a configured Google Maps API key. You can open
                  turn-by-turn navigation directly below.
                </p>
                <a
                  href={QAFFA_BRAND.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E5B87B] text-[#1E201D] text-sm font-semibold hover:bg-[#F0CFA0] transition-colors"
                >
                  Open in Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
