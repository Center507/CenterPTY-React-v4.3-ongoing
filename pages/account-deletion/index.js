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
    title: (t("Account Deletion") || "Account Deletion") + " - " + (configData?.business_name || ""),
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
        <SimpleMobileHeader title={t("Account Deletion")} />
        <CustomContainer>
          <Stack spacing={3} sx={{ py: 4, maxWidth: "820px" }}>
            <Typography sx={{ fontSize: "26px", fontWeight: 700, lineHeight: 1.2 }}>{t("Account Deletion")}</Typography>
            <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t("To delete your account while signed in, go to Settings in your profile and choose Delete Account.")}</Typography>
            <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t("If you cannot sign in, email us from your registered email address and request account deletion. We will verify your identity before deleting your account.")}</Typography>
            <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600" }}>{t("Deleting your account removes your profile and personal data, subject to records we must keep by law for completed orders and payments.")}</Typography>
            {configData?.email ? (
              <Link href={"mailto:" + configData.email}>
                <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "primary.main", textDecoration: "underline" }}>
                  {configData.email}
                </Typography>
              </Link>
            ) : null}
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
