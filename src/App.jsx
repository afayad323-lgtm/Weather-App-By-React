import "./App.css";

import { createTheme, ThemeProvider } from "@mui/material";
import MainCard from "./Card";
import MainButton from "./Button";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import dayjs from "dayjs";
import "dayjs/locale/ar";
import "dayjs/locale/en";
import "./i18n";

//material ui compenet
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  const [locale, setLocale] = useState("ar");
  const [dateAndTime, setDateAndTime] = useState("");
  const { i18n } = useTranslation();

  useEffect(() => {
    // تحديث i18n
    i18n.changeLanguage(locale);

    // تحديث direction
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";

    // تحديث التاريخ والوقت
    dayjs.locale(locale);
    setDateAndTime(dayjs().format("dddd, D MMMM YYYY HH:mm"));
  }, [locale, i18n]);

  return (
    <>
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",

              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              flexDirection: "column",
              marginTop: "100px",
            }}
          >
            {/* card */}
            <MainCard locale={locale} dateAndTime={dateAndTime} />
            {/* end card */}
            <MainButton locale={locale} setLocale={setLocale} />
          </div>
        </Container>
      </ThemeProvider>
    </>
  );
}

export default App;
