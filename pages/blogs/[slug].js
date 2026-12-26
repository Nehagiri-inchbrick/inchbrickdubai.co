import React, { useMemo } from 'react';
import Link from 'next/link';
import Website from '../../pages/layouts/website';
import API_URLS from '@/config/apiconfig';
import LeftSide from '@/components/website/blogs/LeftSide';
import RightSide from '@/components/website/blogs/RightSide';
import { fetchData } from '@/config/fetchApi';
import OfferBlog from '@/components/expo_new/OfferBlog';
import detailStyles from '@/styles/blogs/BlogDetail.module.css';

const Slug = ({ blog, blogCat, blogTag, comment, latestBlog, event }) => {
  const activeExpos = useMemo(() => {
    return Array.isArray(event)
      ? event.filter((expo) => {
          const status = (expo.status || '').toUpperCase();
          return (
            status === 'ACTIVE' ||
            (status === 'UPCOMING' && Number(expo.default_status) === 1)
          );
        })
      : [];
  }, [event]);

  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h2>Article not found</h2>
        <Link href="/blogs" className="btn btn-outline-dark mt-3">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className={detailStyles.pageWrapper}>
      <div className="container">
        {/* Optional Active Expo Alert Bar */}
        {activeExpos.length > 0 && <OfferBlog event={activeExpos} />}

        {/* Top Breadcrumb Nav */}
        <nav className={detailStyles.breadcrumbNav} aria-label="Breadcrumb">
          <Link href="/" className={detailStyles.breadcrumbLink}>
            Home
          </Link>
          <span className={detailStyles.breadcrumbSep}>/</span>
          <Link href="/blogs" className={detailStyles.breadcrumbLink}>
            Insights &amp; Blogs
          </Link>
          <span className={detailStyles.breadcrumbSep}>/</span>
          <span className={detailStyles.breadcrumbCurrent}>{blog.title}</span>
        </nav>

        {/* Main 2-Column Editorial Grid matching reference image */}
        <div className={`row ${detailStyles.mainLayoutRow}`}>
          {/* Main Article Content (Title, Meta, Image, Content, Comments) */}
          <div className="col-lg-8">
            <LeftSide data={blog} comment={comment} />
          </div>

          {/* Clean Magazine Sidebar (Socials, Categories, Popular Posts, Tag Cloud, Ad) */}
          <div className="col-lg-4">
            <RightSide
              category={blogCat}
              tags={blogTag}
              latestBlog={latestBlog}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slug;

Slug.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export async function getServerSideProps(context) {
  const { slug } = context.query;
  try {
    const blog = await fetchData(API_URLS.BLOG, { slug });
    const meta = await fetchData(API_URLS.META, {
      slug: `blogs/${slug}`,
      columns: 'title,description,thumbnail,slug',
    });

    if (blog?.total > 0) {
      const blogCode = blog.data[0].code;
      const latestBlog = await fetchData(API_URLS.BLOG, {
        status: 1,
        limit: 15,
      });
      const blogCats = await fetchData(API_URLS.BLOGCATEGORY, { status: 1 });
      const comments = await fetchData(API_URLS.COMMENT, { status: 1, blogCode });
      const blogTags = await fetchData(API_URLS.BLOG_TAG);

      const eventRes = await fetchData(API_URLS.EVENTDETAILS, {
        status: '!UPCOMING',
      });
      const event = eventRes?.data || [];

      return {
        props: {
          blog: blog.data[0],
          blogCat: blogCats?.data || [],
          blogTag: blogTags?.data || [],
          comment: comments?.data || [],
          latestBlog: latestBlog?.data || [],
          meta: meta?.data?.[0] || null,
          event,
        },
      };
    }
    return {
      notFound: true,
    };
  } catch (error) {
    return { props: {} };
  }
}
