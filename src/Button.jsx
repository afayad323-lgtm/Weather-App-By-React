import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function MainButton({ locale, setLocale }) {
  function handleLangClick() {
    setLocale(locale === "ar" ? "en" : "ar");
  }
  return (
    <div
      style={{
        display: "flex",

        width: "90%",

        marginTop: "20px",
      }}
    >
      <Button
        variant="text"
        style={{ color: "#0d47a1", fontWeight: "bold" }}
        onClick={handleLangClick}
      >
        {locale == "en" ? "Arabic" : "انجليزي"}
      </Button>
    </div>
  );
}
