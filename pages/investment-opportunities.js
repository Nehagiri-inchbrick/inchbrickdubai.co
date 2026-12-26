import Website from './layouts/website';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import InvestHub from '@/components/website/invest/InvestHub';

const InvestmentOpportunities = () => <InvestHub />;

export default InvestmentOpportunities;

InvestmentOpportunities.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export async function getStaticProps() {
  const fallback = {
    title: 'Investment Opportunities in Dubai | Inch & Brick Realty',
    description:
      'Compare Dubai corridors, match projects, model payment plans, and preview ROI — a streamlined investment hub for serious buyers.',
    slug: 'investment-opportunities',
    thumbnail: null,
  };

  try {
    const meta = await fetchData(API_URLS.META, {
      slug: 'investment-opportunities',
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
