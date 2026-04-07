import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SEO_DEFAULTS } from '../lib/seo';

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
    keywords?: string;
    siteName?: string;
    image?: string;
    noindex?: boolean;
    schema?: string | object; // JSON-LD schema payload (stringified or object)
}

const SEO = ({
    title,
    description,
    canonical,
    keywords,
    siteName = SEO_DEFAULTS.siteName,
    image,
    noindex,
    schema
}: SEOProps) => {
    const location = useLocation();
    const siteUrl = SEO_DEFAULTS.siteUrl;
    const fullUrl = canonical ?? `${siteUrl}${location.pathname}`;
    const imageUrl = image ?? SEO_DEFAULTS.defaultImage;
    const schemaString = typeof schema === 'string' ? schema : (schema ? JSON.stringify(schema) : undefined);

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            {noindex ? (
                <meta name="robots" content="noindex, nofollow" />
            ) : (
                <meta name="robots" content="index, follow" />
            )}
            <link rel="canonical" href={fullUrl} />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:image" content={imageUrl} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />

            {/* Structured Data (JSON-LD) */}
            {schemaString && (
                <script type="application/ld+json">
                    {schemaString}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
