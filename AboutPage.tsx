import { useLanguage } from '../App';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({ title, description, keywords }) => {
  const { lang } = useLanguage();

  return (
    <>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={window.location.href} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={window.location.href} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={window.location.href} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
    </>
  );
};

export default SEOHead;