import React from 'react'
import Website from '../layouts/website'
import { fetchData } from '@/config/fetchApi'
import API_URLS from '@/config/apiconfig'

// Premium Events components
import EventsBanner from '@/components/expo_new/EventsBanner'
import UpcomingGlobalEvents from '@/components/expo_new/UpcomingGlobalEvents'
import {
  ExpoPerks,
  EventsMasterSection,
  VipPassCta,
} from '@/components/expo_new/EventSections'

// Existing Gallery component
import Gallery from '@/components/expo_new/Gallery'

const Index = ({
  developer = [],
  team = [],
  press = [],
  event = [],
  gallery = [],
  eventPage = [],
  meta = null,
}) => {
  const getSection = (name) =>
    Array.isArray(eventPage)
      ? eventPage.find((s) => s.sectionName === name) || null
      : null;

  // Compute stats for banner and quick stats
  const normalizedEvents = Array.isArray(event) ? event : [];
  const pastCount = normalizedEvents.filter(
    (e) => (e.status || '').toUpperCase() === 'COMPLETED' || (e.status || '').toUpperCase() === 'PAST'
  ).length;
  const cityCount = [...new Set(normalizedEvents.map((e) => e.city).filter(Boolean))].length;

  return (
    <>
      <section>
        {/* 1. IMMERSIVE HERO BANNER */}
        <EventsBanner
          data={meta}
          event={event}
          developer={developer}
          totalPast={pastCount}
          totalCities={cityCount}
        />

        {/* 2. UPCOMING GLOBAL EXPOS (DATE-WISE TIMELINE ACROSS COUNTRIES) */}
        <UpcomingGlobalEvents events={event} />

        {/* 3. VIP BUYER PRIVILEGES (WHY ATTEND) */}
        <ExpoPerks section={getSection('perks')} />

        {/* 4. CURATED MASTER SHOWCASES WITH INTERACTIVE FILTER TABS */}
        <EventsMasterSection events={event} section={getSection('past-showcases')} />

        {/* 5. PRIVATE VIP BRIEFING CALLOUT */}
        <VipPassCta section={getSection('vip-cta')} />

        {/* 6. EVENT GALLERY */}
        <Gallery data={gallery} event={event} section={getSection('gallery')} />
      </section>

      <style jsx>
        {`section { background: #fff; }`}
      </style>
    </>
  )
}

export default Index

Index.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
}

export const getServerSideProps = async () => {
  try {
    const [
      eventRes,
      developerRes,
      teamRes,
      pressRes,
      galleryRes,
      eventPageRes,
      metaRes,
    ] = await Promise.all([
      fetchData(API_URLS.EVENTDETAILS, { status: "!POSTPONED" }).catch(
        () => ({ data: [] })
      ),
      fetchData(API_URLS.DEVELOPER, { status: 1 }).catch(() => ({ data: [] })),
      fetchData(API_URLS.AGENT, {
        status: 1,
        is_agent: 1,
        sort: "order:asc",
      }).catch(() => ({ data: [] })),
      fetchData(API_URLS.PRESS, {
        status: 1,
        columns: "logo,slug,title",
      }).catch(() => ({ data: [] })),
      fetchData(API_URLS.EVENTFILE, { status: 1, limit: 15 }).catch(() => ({
        data: [],
      })),
      fetchData(API_URLS.EVENTPAGE, {
        eventName: "events-index",
        status: 1,
      }).catch(() => ({ data: [] })),
      fetchData(API_URLS.META, {
        slug: "events",
        columns: "title,description,thumbnail,slug",
      }).catch(() => ({ data: [] })),
    ]);

    return {
      props: {
        developer: developerRes?.data || [],
        team: teamRes?.data || [],
        press: pressRes?.data || [],
        event: eventRes?.data || [],
        gallery: galleryRes?.data || [],
        eventPage: eventPageRes?.data || [],
        meta: metaRes?.data?.[0] || null,
      },
    };
  } catch (err) {
    console.error("Events page getServerSideProps error:", err);
    return {
      props: {
        developer: [],
        team: [],
        press: [],
        event: [],
        gallery: [],
        eventPage: [],
        meta: null,
      },
    };
  }
};
