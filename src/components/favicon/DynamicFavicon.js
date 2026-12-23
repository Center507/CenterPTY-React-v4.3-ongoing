import React from "react";
import Head from "next/head";
import placeholder from "../../../public/static/no-image-found.png";
const DynamicFavicon = ({ configData }) => {
  const placeholderSrc =
    typeof placeholder === "string" ? placeholder : placeholder?.src;
  const faviconHref =
    configData?.fav_icon_full_url ||
    placeholderSrc ||
    "/static/no-image-found.png";
  return (
    <Head>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={faviconHref}
      />
      <link rel="icon" href={faviconHref} />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={faviconHref}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={faviconHref}
      />
    </Head>
  );
};

DynamicFavicon.propTypes = {};

export default DynamicFavicon;
