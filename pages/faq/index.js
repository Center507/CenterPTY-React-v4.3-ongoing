import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { Stack, Typography } from "@mui/material";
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
    title: (t("FAQ") || "FAQ") + " - " + (configData?.business_name || ""),
    description: metaData?.description || "",
    image: "" + (metaData?.image || configData?.logo_full_url || ""),
    robotsMeta: metaData?.robotsMeta || "",
  })
  if (!configData) {
    return <div>{t("Configuration data is not available")}</div>;
  }
  const qa = [
    ["How do I find products and stores?", "Browse the available stores and products from the home page, or use search to find items offered in your area."],
    ["How do I get help with an order?", "Open Help and Support to find the support options provided for your account."],
    ["How do I delete my account?", "Use Delete Account in your profile settings. If you cannot sign in, see the Account Deletion page for the available contact option."],
  ];
  return (
    <>
      <CssBaseline />
      <SEO title={metadata.title} description={metadata.description} image={metadata.image} robotsMeta={metadata.robotsMeta} configData={configData} />
      <MainLayout configData={configData}>
        <SimpleMobileHeader title={t("FAQ")} />
        <CustomContainer>
          <Stack spacing={3} sx={{ py: 4, maxWidth: "820px" }}>
            <Typography sx={{ fontSize: "26px", fontWeight: 700, lineHeight: 1.2 }}>{t("FAQ")}</Typography>
            {qa.map(([q, a]) => (
              <Stack key={q} spacing={1}>
                <Typography sx={{ fontSize: "17px", fontWeight: 700 }}>{t(q)}</Typography>
                <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t(a)}</Typography>
              </Stack>
            ))}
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
