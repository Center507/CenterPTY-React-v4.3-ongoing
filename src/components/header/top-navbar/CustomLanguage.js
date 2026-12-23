import React, { useEffect, useRef, useState } from "react";

import { ListItemIcon, MenuItem, Stack, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import eng from "../../../../public/landingpage/us.svg";
import { languageList } from "./language/languageList";
import { normalizeLanguageCode, readStoredLanguage } from "utils/normalizeLanguageCode";

import { toast } from "react-hot-toast";

import i18n, { t } from "i18next";
import cookie from "js-cookie";
import { useTheme } from "@mui/material/styles";
import { StyledMenu, TopBarButton } from "../NavBar.style";
import { useSettings } from "contexts/use-settings";

const getValues = (settings) => ({
  direction: settings.direction,
  responsiveFontSizes: settings.responsiveFontSizes,
  theme: settings.theme,
});

const CustomLanguage = ({ formmobilemenu }) => {
  const theme = useTheme();
  const [language, setLanguage] = useState("en");
  const [anchorEl, setAnchorEl] = useState(null);
  const { settings, saveSettings } = useSettings();
  const [values, setValues] = useState(getValues(settings));
  const anchorRef = useRef(null);
  //const { configData } = useSelector((state) => state.configDataSettings);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const languageSetting = readStoredLanguage();
      localStorage.setItem("language-setting", JSON.stringify(languageSetting));
      cookie.set("languageSetting", languageSetting);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const languageSetting = readStoredLanguage();
      localStorage.setItem("language-setting", JSON.stringify(languageSetting));
      setLanguage(languageSetting);
      i18n.changeLanguage(languageSetting);
    }
  }, [language]);

  const handleClick = (event) => {
    // i18n.changeLanguage(language)
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    settings && setValues(getValues(settings));
  }, [settings]);
  const open = Boolean(anchorEl);

  const handleChangeLanguage = (lan) => {
    const languageCode = normalizeLanguageCode(lan);
    i18n.changeLanguage(languageCode);
    setLanguage(languageCode);

    localStorage.setItem("language-setting", JSON.stringify(languageCode));
    cookie.set("languageSetting", languageCode);
    saveSettings({
      ...values,
      direction: "ltr",
    });
    toast.success(t("Language changed"));

    window.location.reload();
  };

  return (
    <>
      <TopBarButton
        formmobilemenu={formmobilemenu}
        // id="demo-customized-button"
        variant="text"
        size="small"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        disableElevation
        onClick={handleClick}
        startIcon={
          <Stack color={theme.palette.neutral[1000]}>
            <img
              width={20}
              height={21}
              src={languageList.find((item) => item.languageCode === normalizeLanguageCode(language))?.countryFlag || eng.src}
              alt="Language Image"
            />
          </Stack>
        }
        endIcon={
          <Stack color={theme.palette.neutral[1000]}>
            <KeyboardArrowDownIcon />
          </Stack>
        }
      >
        <Typography color={theme.palette.neutral[1000]}>
          {languageList.find((item) => item.languageCode === normalizeLanguageCode(language))?.languageName || "English"}
        </Typography>
      </TopBarButton>
      <StyledMenu
        disableScrollLock={true}
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {languageList.map((lan, index) => (
          <MenuItem
            onClick={() => handleChangeLanguage(lan.languageCode)}
            disableRipple
            key={index}
            sx={{
              "&:hover": {
                backgroundColor: "primary.main",
              },
            }}
          >
            <ListItemIcon>
              <img width={20} height={21} src={lan.countryFlag} alt="" />
            </ListItemIcon>
            {lan.languageName}
          </MenuItem>
        ))}
      </StyledMenu>
    </>
  );
};

CustomLanguage.propTypes = {};

export default CustomLanguage;
