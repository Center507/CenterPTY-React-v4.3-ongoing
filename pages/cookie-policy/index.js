import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { Stack, Typography } from "@mui/material";
import Link from "next/link";
import MainLayout from "../../src/components/layout/MainLayout";
import SimpleMobileHeader from "components/common/SimpleMobileHeader";
import { useTranslation } from "react-i18next";
import SEO from "../../src/components/seo";
import CustomContainer from "../../src/components/container";
import { processMetadata } from "utils/fetchPageMetaData";
import { getCommonServerSideProps } from "utils/serverSidePropsHelper";

const Index = ({ configData, metaData }) => {
  const { t } = useTranslation();
  const metadata = processMetadata(metaData, {
    title: (t("Cookie Policy") || "Cookie Policy") + " - " + (configData?.business_name || ""),
    description: metaData?.description || "",
    image: "" + (metaData?.image || configData?.logo_full_url || ""),
    robotsMeta: metaData?.robotsMeta || "",
  })
  if (!configData) {
    return <div>{t("Configuration data is not available")}</div>;
  }
  return (
    <>
      <CssBaseline />
      <SEO
        title={metadata.title}
        description={metadata.description}
        image={metadata.image}
        robotsMeta={metadata.robotsMeta}
        configData={configData}
      />
      <MainLayout configData={configData}>
        <SimpleMobileHeader title={t("Cookie Policy")} />
        <CustomContainer>
          <Stack spacing={3} sx={{ py: 4, maxWidth: "820px" }}>
            <Typography sx={{ fontSize: "26px", fontWeight: 700, lineHeight: 1.2 }}>{t("Cookie Policy")}</Typography>
            <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t("This website uses browser storage and cookies for site functions, including remembering your language and cookie-banner choice. The cookie notice offers Accept and Deny.")}</Typography>
            <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t("In this website version, the choice is saved in your browser; the notice does not provide separate cookie categories or block every use of browser storage when you choose Deny. For information about personal data and sign-in, see our Privacy Policy.")}</Typography>
          </Stack>
        </CustomContainer>
      </MainLayout>
    </>
  );
};

export default Index;

export const getServerSideProps = async (context) => {
    return await getCommonServerSideProps(context, 'privacy_policy_page')
}
