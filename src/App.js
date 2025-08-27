import "./App.css";

import { createTheme, ThemeProvider } from "@mui/material";
import Typography from "@mui/material/Typography";
import axios from "axios";
import moment from "moment";
import "moment/locale/ar";
import { useTranslation } from "react-i18next";

//material ui components
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import React, { useState, useEffect } from "react";

const theme = createTheme({
  typography: {
    fontFamily: "Masri",
  },
});

let cancelAxios = null;

function App() {
  const [dateTime, setdateTime] = useState(null);
  const [locale, setLoacle] = useState("ar");
  const { t, i18n } = useTranslation();

  const [Temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  function handlelanguageclick() {
    if (locale == "en") {
      setLoacle("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
      setdateTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    } else {
      setLoacle("en");
      moment.locale("en");
      i18n.changeLanguage("en");
      setdateTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    }
  }

  useEffect(() => {
    i18n.changeLanguage("ar");
  }, []);

  useEffect(() => {
    setdateTime(moment().format("MMMM Do YYYY, h:mm:ss a"));

    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=36.20124000&lon=37.16117000&appid=d53872383b283fcfc83b554cc5eb895d",
        {
          canelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        // handle success

        console.log(response);
        const number = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseicon = response.data.weather[0].icon;
        console.log(responseicon);
        setTemp({
          number: number,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${responseicon}@2x.png`,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });

    return () => {
      console.log("Canceling");
      cancelAxios();
    };
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" sx={{}}>
          {/*content container */}
          <div
            style={{
              height: "100vh",

              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/*Card*/}
            <div
              dir={locale == "ar" ? "rtl" : "ltr"}
              style={{
                width: "100%",
                background: "rgb(28 52 91/36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15spx",
                boxShadow: "0 11px 1px rgba(0,0,0,0.05)  ",
              }}
            >
              {/*Content*/}
              <div>
                {/*city & TYpe*/}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                  dir={locale == "ar" ? "rtl" : "ltr"}
                >
                  <Typography variant="h2" sx={{ marginRight: 2 }}>
                    {t("Aleppo")}
                  </Typography>

                  <Typography variant="h5" sx={{ marginRight: 2 }}>
                    {dateTime}
                  </Typography>
                </div>
                {/*======city & TYpe End========*/}
                <hr />
                {/*Container of cloud plus des */}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/*DEGREE & dES */}
                  <div>
                    {/**tempratureee */}
                    <div style={{ display: "flex" }}>
                      <Typography variant="h1" sx={{ textAlign: "right" }}>
                        {Temp.number}
                      </Typography>

                      {/*tepm image */}
                      <img src={Temp.icon} alt="" />
                    </div>
                    {/**tempratureee End========= */}
                    <Typography variant="h6" sx={{}}>
                      {t(Temp.description)}
                    </Typography>

                    {/**Min & Max */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h5>
                        {t("Min")}:{Temp.min}
                      </h5>
                      <h5>|</h5>
                      <h5>
                        {t("Max")}:{Temp.max}
                      </h5>
                    </div>
                  </div>

                  {/*=====DEGREE & DES======= */}

                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
                {/*Container of cloud plus des ==============*/}
              </div>
              {/*Content End========*/}
            </div>
            {/*Card End=========*/}
            {/*TRanslation button */}
            <div
              dir={locale == "ar" ? "rtl" : "ltr"}
              style={{
                display: "flex",
                width: "100%",
                justifyContent: "end",
                marginTop: "20px",
              }}
            >
              <Button
                onClick={handlelanguageclick}
                sx={{ color: "white" }}
                variant="text"
              >
                {locale == "en" ? "Arabic" : "انحليزي"}
              </Button>
            </div>
            {/*TRanslation button=============== */}
          </div>
          {/*content container Endddd  */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
