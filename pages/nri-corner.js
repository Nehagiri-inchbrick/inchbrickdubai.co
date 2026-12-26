import Website from './layouts/website';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import NriHub from '@/components/website/nri/NriHub';

const NriCorner = () => <NriHub />;

export default NriCorner;

NriCorner.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export async function getStaticProps() {
  const fallback = {
    title: 'NRI Corner — Invest in Dubai from Anywhere | Inch & Brick Realty',
    description:
      'Everything an NRI needs to invest in Dubai real estate — RERA-verified properties, FEMA-ready paperwork, virtual tours, and a dedicated NRI desk.',
    slug: 'nri-corner',
    thumbnail: null,
  };

  try {
    const meta = await fetchData(API_URLS.META, {
      slug: 'nri-corner',
      columns: 'title,description,thumbnail,slug',
    });
    return {
      props: { meta: meta?.data?.[0] || fallback },
      revalidate: 30,
    };
  } catch {
    return { props: { meta: fallback }, revalidate: 30 };
  }
}
