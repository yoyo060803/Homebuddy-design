import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "HomeBuddy Services - Professional Home Services in Vancouver BC",
  description = "Professional home services in Vancouver BC. House cleaning from $20, lawn care, moving assistance, and handyman services. Book online with trusted local professionals.",
  keywords = "homebuddy, homebuddy services, home buddy vancouver, home buddy services, home services Vancouver, house cleaning Vancouver, lawn care Vancouver, moving services Vancouver, handyman services BC",
  image = "https://myhomebuddy.ca/og-image.jpg",
  url = "https://myhomebuddy.ca",
  type = "website",
  structuredData = null
}) => {
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;