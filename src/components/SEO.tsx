// src/components/SEO.tsx
import { BASE_URL } from '@/consts';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl?: string;
  robots?: string;
}

function SEO({
  title,
  description,
  canonicalUrl,
  ogImageUrl,
  robots,
}: SEOProps) {
  const fullTitle = `${title} | Flikky`;
  const finalCanonical = `${BASE_URL}${canonicalUrl}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      <meta
        name="keywords"
        content="тренажёр слепой печати, печать вслепую, клавиатурный тренажёр, Flikky"
      />

      <meta name="robots" content={robots || 'index, follow'} />
      <link rel="canonical" href={finalCanonical} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={finalCanonical} />
      {ogImageUrl && <meta property="og:image" content={ogImageUrl} />}

      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImageUrl && <meta name="twitter:image" content={ogImageUrl} />}
    </Helmet>
  );
}

export default SEO;
