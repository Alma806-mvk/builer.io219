import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
}

export const SEO = ({ title, description, path, image, type = "website" }: SEOProps) => {
  const location = useLocation();
  const canonical = (typeof window !== "undefined" ? window.location.origin : "") + (path ?? location.pathname);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <link rel="canonical" href={canonical} />
    </Helmet>
  );
};
