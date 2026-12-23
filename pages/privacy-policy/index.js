import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import CssBaseline from "@mui/material/CssBaseline";
import { Typography } from "@mui/material";
import CustomContainer from "../../src/components/container";
import MainLayout from "../../src/components/layout/MainLayout";
import SimpleMobileHeader from "components/common/SimpleMobileHeader";
import PolicyPage from "../../src/components/policy-page";
import useGetPolicyPage from "../../src/api-manage/hooks/react-query/useGetPolicyPage";
import SEO from "../../src/components/seo";
import { getImageUrl } from "utils/CustomFunctions";
import { getCommonServerSideProps } from "utils/serverSidePropsHelper";
import { processMetadata } from "utils/fetchPageMetaData";

const Index = ({ configData,metaData }) => {
  const { t } = useTranslation();
  const metadata = processMetadata(metaData, {
    title: metaData?.title ||` privacy and policy - ${configData?.business_name}`,
    description: metaData?.description || '',
    image: `${metaData?.image || configData?.logo_full_url}`,
    robotsMeta: metaData?.robotsMeta || ''
  })

  // Fetch privacy policy data
  const { data, refetch, isFetching, error } = useGetPolicyPage(
    "api/v1/privacy-policy"
  );

  // Refetch data when the component mounts
  useEffect(() => {
    refetch();
  }, [refetch]);

  // Handle loading and error states
  if (error) {
    return <div>{t("Failed to load privacy policy. Please try again later.")}</div>;
  }

  if (!configData) {
    return <div>{t("Configuration data is not available.")}</div>;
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
      <MainLayout configData={configData} >
        <SimpleMobileHeader title="Privacy Policy" />
        <PolicyPage
          data={data}
          title={t("Privacy Policy")}
          isFetching={isFetching}
        />
        <CustomContainer>
          <Typography sx={{ fontSize: "15px", lineHeight: 1.6, color: "neutral.600", pb: 4 }}>
            {t("When a social sign-in option is enabled and you choose it, this website sends the provider sign-in credential, provider account identifier and email to our authentication service to authenticate you or create your account. If more information is needed, the sign-in flow may ask for additional account details, such as your phone number.")}
          </Typography>
        </CustomContainer>
      </MainLayout>
    </>
  );
};

export default Index;

export const getServerSideProps = async (context) => {
  return await getCommonServerSideProps(context, 'privacy_policy_page')
}

