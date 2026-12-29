import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { fetchHome } from "@/config/PageApiData";
import Website from "./layouts/website";
import {
  developer,
  enjoyaday,
  featureProperty,
  location,
  offplanProperty,
  propertyType,
  readytomove,
  service,
  team,
  whyUs,
} from "@/components/website/home/HomeContent";
import { fetchData, fetchMCQuestion } from "@/config/fetchApi";
import ModalMcq from "@/components/website/mcq/ModalMcq";
import API_URLS, { PROPERTIES } from "@/config/apiconfig";
import OfferPopup from "@/components/expo_new/OfferPopup";
import VideoGrid from "@/components/website/home/InstaVideos";
import ReviewSection from "@/components/website/home/ReviewNew";
import InstagramSection from "@/components/website/home/InstagramSection";
import LookingFor from "@/components/website/home/LookingFor";
import MarketInsights from "@/components/website/home/MarketInsights";
import HotDeals from "@/components/website/home/HotDeals";
import InvestSmart from "@/components/website/home/InvestSmart";
import FeaturedProjectsSlider from "@/components/website/home/FeaturedProjectsSlider";

// Lazy load all components
const Banner = dynamic(() => import("@/components/website/home/Banner"));
const PropertyType = dynamic(() =>
  import("@/components/website/property/PropertyType")
);
const Service = dynamic(() => import("@/components/website/services/service"));
const PropertyFeature = dynamic(() =>
  import("@/components/website/property/PropertyFeature")
);
const OffPlan = dynamic(() => import("@/components/website/property/OffPlan"));
const ProminentLocalities = dynamic(() =>
  import("@/components/website/home/ProminentLocalities")
);
const PressSection = dynamic(() =>
  import("@/components/website/home/PressSection")
);
const Working = dynamic(() => import("@/components/website/home/Working"));
const WhyDubai = dynamic(() => import("@/components/website/home/WhyDubai"));
const Builder = dynamic(() => import("@/components/website/home/Builder"));
const WhyInchBrick = dynamic(() =>
  import("@/components/website/home/WhyInchBrick")
);
const Agent = dynamic(() => import("@/components/website/home/Agent"));
const TourismSection = dynamic(() =>
  import("@/components/website/tourism/TourismSection")
);
const TriggerSection = dynamic(() =>
  import("@/components/website/form/TriggerSection")
);
const MarketTrand = dynamic(() =>
  import("@/components/website/home/MarketTrand")
);
const Review = dynamic(() => import("@/components/website/home/Review"));
const BlogSection = dynamic(() =>
  import("@/components/website/blogs/BlogSection")
);
const BlogCard = dynamic(() => import("@/components/website/blogs/BlogCard"));
const BlogShowcase = dynamic(() =>
  import("@/components/website/home/BlogShowcase")
);
const LightCreativeBlog = dynamic(() =>
  import("@/components/website/home/LightCreativeBlog")
);
const TrendingProjects = dynamic(() =>
  import("@/components/website/home/TrendingProjects")
);
const DeveloperShowcase = dynamic(() =>
  import("@/components/website/home/DeveloperShowcase")
);
const WhyDubaiShowcase = dynamic(() =>
  import("@/components/website/home/WhyDubaiShowcase")
);
const TeamShowcase = dynamic(() =>
  import("@/components/website/home/TeamShowcase")
);
const HomePropertyShowcase = dynamic(() =>
  import("@/components/website/home/HomePropertyShowcase")
);

const Index = ({ homeData, offers, activeEvent }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [mcqQuestion, setMcqQuestion] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Redirect first-time / unauthenticated visitors to /login unless skipped
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hasSkipped =
      sessionStorage.getItem("skip_login_gate") === "1" ||
      localStorage.getItem("skip_login_gate") === "1";
    const hasToken = Boolean(localStorage.getItem("userToken") || localStorage.getItem("token"));
    if (!hasSkipped && !hasToken) {
      router.replace("/login");
    }
  }, [router]);

  // fetch mcq
  const fetchMcqData = async () => {
    try {
      const res = await fetchMCQuestion({ status: 1, limit: 5 });
      setMcqQuestion(res);
      localStorage.setItem(
        "MCQuestion",
        JSON.stringify({ data: res, timestamp: new Date().getTime() })
      );
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    if (homeData) {
      setLoading(false);
    }
    fetchMcqData();
  }, [homeData]);

  // open offer modal automatically if offers + activeEvent exist
  useEffect(() => {
    if (offers && offers.length > 0 && activeEvent) {
      setShowModal(true);
    }
  }, [offers, activeEvent]);

  // handle redirect when clicking popup

  if (!homeData) {
    return (
      <>{loading ? <div className="my-5">Loading...</div> : <div>No data</div>}</>
    );
  }

  const {
    PType,
    Location,
    agent,
    Developer,
    readyProperty,
    offplan,
    featured,
    trending,
    news,
    blog,
    press,
  } = homeData;

  return (
    <>

      {offers && offers.length > 0 && activeEvent ? (
        <OfferPopup show={showModal} offer={offers} onClose={() => setShowModal(false)} />
      ) : (
        mcqQuestion && <ModalMcq data={mcqQuestion} />
      )}

      {/* 1. Hero + search */}
      <Banner />

      {/* 2. What are you looking for? (intent paths) */}
      <LookingFor />

      {/* 2b. Featured Projects creative showcase slider */}
      <FeaturedProjectsSlider
        featured={featured}
        offplan={offplan}
        readyProperty={readyProperty}
        trending={trending}
      />

      {/* 3. Explore prime areas */}
      <ProminentLocalities data={Location} heading={location} />

      {/* 3b. Market insights: top areas, stronger returns */}
      <MarketInsights />

      {/* 4. Exclusive hot deals + EMI calculator */}
      <HotDeals data={trending} />

      {/* 5. Trusted brands + iconic projects */}
      <DeveloperShowcase data={Developer} projects={trending} />

      {/* 6. Building trust, delivering results */}
      <WhyDubaiShowcase />

      {/* 7. Invest smart: entry price vs future value */}
      <InvestSmart />

      {/* 8. Real people, real stories (combined text reviews + video testimonials) */}
      <ReviewSection />

      {/* 10. Insights and property tips */}
      <LightCreativeBlog data={blog} />

      <style jsx global>{`
        @media (max-width: 767px) {
          body {
            background: #f6f4ef;
          }
          main section:not([data-hero]) {
            padding-top: 34px !important;
            padding-bottom: 34px !important;
          }
          main section h2 {
            font-size: clamp(1.65rem, 6.8vw, 2.1rem) !important;
            line-height: 1.12 !important;
          }
        }
      `}</style>


      {/* <Service heading={service} /> */}
      {/* <div className="section light-bg feature goldan-line">
        <PropertyFeature
          data={featured}
          tag={true}
          title="Feature Property"
          heading={featureProperty}
        />
      </div> */}
      {/* <div className="section dark-bg feature offplan goldan-line">
        <OffPlan data={offplan} heading={offplanProperty} />
      </div> */}
      {/* <div className="section dark-bg feature goldan-line">
        <PropertyFeature
          data={readyProperty}
          tag={false}
          title="Ready to Move Property"
          heading={readytomove}
        />
      </div> */}

      {/* <div className="section dark-bg goldan-line">
        <Working heading={enjoyaday} />
      </div> */}
      {/*       
      <div className="section light-bg goldan-line">
        <Agent data={agent} type="team" heading={team} />
      </div> */}
      {/* <div className="dark-bg">
        <MarketTrand />
      </div> */}

      {/* <div className="section light-bg goldan-line why-inchbrick">
        <WhyInchBrick heading={whyUs} />
      </div>
      */}
      {/* <div className="section dark-bg property-type goldan-line">
        <Review />
      </div> */}
      {/* <div className="section light-bg goldan-line trigger-frm">
        <TriggerSection />
      </div> */}
      {/* <div className="section light-bg goldan-line">
        <BlogSection title="Latest Blog" data={blog} />
      </div> */}
      {/* <div className="section light-bg">
        <PressSection data={press} />
      </div> */}

      {/* <div className="section dark-bg tourism">
        <TourismSection />
      </div> */}
      {/* <div className="section dark-bg">
        <BlogCard data={news} title="Latest News" />
      </div> */}

    </>
  );
};

Index.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};
export const getStaticProps = async () => {
  try {
    const [offers, meta, homeData, activeEventRes] = await Promise.all([
      fetchData(API_URLS.OFFERS, { status: 1 }).catch(() => ({ data: [] })),
      fetchData(API_URLS.META, {
        slug: "home",
        columns: "title,description,slug",
      }).catch(() => ({ data: [] })),
      fetchHome().catch(() => ({})),
      fetchData(API_URLS.EVENTDETAILS, {
        status: "ACTIVE",
        limit: 1,
      }).catch(() => ({ data: [] })),
    ]);

    return {
      props: {
        homeData: homeData || {},
        offers: offers?.data || [],
        meta: meta?.data?.[0] || null,
        activeEvent: activeEventRes?.data?.[0] || null,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error("Home getStaticProps error:", error);
    return {
      props: {
        homeData: {},
        offers: [],
        meta: null,
        activeEvent: null,
      },
      revalidate: 60,
    };
  }
};

export default Index;
