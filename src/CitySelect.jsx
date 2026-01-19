import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useTranslation } from "react-i18next";

const cities = [
  // مصر
  { value: "Cairo,EG", label: "Cairo - القاهرة" },
  { value: "Alexandria,EG", label: "Alexandria - الإسكندرية" },
  { value: "Giza,EG", label: "Giza - الجيزة" },
  { value: "Aswan,EG", label: "Aswan - أسوان" },
  { value: "Luxor,EG", label: "Luxor - الأقصر" },
  { value: "Sharm El Sheikh,EG", label: "Sharm El-Sheikh - شرم الشيخ" },
  { value: "Hurghada,EG", label: "Hurghada - الغردقة" },
  { value: "Suez,EG", label: "Suez - السويس" },
  { value: "Ismailia,EG", label: "Ismailia - الإسماعيلية" },
  { value: "Mansoura,EG", label: "Mansoura - المنصورة" },

  // الإمارات
  { value: "Dubai,AE", label: "Dubai - دبي" },
  { value: "Abu Dhabi,AE", label: "Abu Dhabi - أبوظبي" },
  { value: "Sharjah,AE", label: "Sharjah - الشارقة" },
  { value: "Ajman,AE", label: "Ajman - عجمان" },
  { value: "Al Ain,AE", label: "Al Ain - العين" },

  // السعودية
  { value: "Riyadh,SA", label: "Riyadh - الرياض" },
  { value: "Jeddah,SA", label: "Jeddah - جدة" },
  { value: "Mecca,SA", label: "Mecca - مكة" },
  { value: "Medina,SA", label: "Medina - المدينة المنورة" },
  { value: "Dammam,SA", label: "Dammam - الدمام" },

  // الكويت
  { value: "Kuwait City,KW", label: "Kuwait City - الكويت" },
  { value: "Hawally,KW", label: "Hawally - حولي" },
  { value: "Salmiya,KW", label: "Salmiya - السالمية" },

  // قطر
  { value: "Doha,QA", label: "Doha - الدوحة" },
  { value: "Al Rayyan,QA", label: "Al Rayyan - الريان" },
  { value: "Al Wakrah,QA", label: "Al Wakrah - الوكرة" },

  // أوروبا
  { value: "Paris,FR", label: "Paris - باريس" },
  { value: "London,GB", label: "London - لندن" },
  { value: "Berlin,DE", label: "Berlin - برلين" },
  { value: "Rome,IT", label: "Rome - روما" },
  { value: "Madrid,ES", label: "Madrid - مدريد" },
  { value: "Amsterdam,NL", label: "Amsterdam - أمستردام" },

  // آسيا
  { value: "Beijing,CN", label: "Beijing - بكين" },
  { value: "Tokyo,JP", label: "Tokyo - طوكيو" },
  { value: "Seoul,KR", label: "Seoul - سيول" },
  { value: "Bangkok,TH", label: "Bangkok - بانكوك" },
  { value: "Delhi,IN", label: "Delhi - دلهي" },

  // أمريكا
  { value: "New York,US", label: "New York - نيويورك" },
  { value: "Los Angeles,US", label: "Los Angeles - لوس أنجلوس" },
  { value: "Chicago,US", label: "Chicago - شيكاغو" },
  { value: "Toronto,CA", label: "Toronto - تورنتو" },
  { value: "Mexico City,MX", label: "Mexico City - مكسيكو سيتي" },

  // أستراليا وأفريقيا
  { value: "Sydney,AU", label: "Sydney - سيدني" },
  { value: "Melbourne,AU", label: "Melbourne - ملبورن" },
  { value: "Johannesburg,ZA", label: "Johannesburg - جوهانسبرغ" },
  { value: "Cape Town,ZA", label: "Cape Town - كيب تاون" },
];
export default function CitySelect({ value, onChange, disabled, locale }) {
  const { t } = useTranslation();

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl
        fullWidth
        disabled={disabled}
        sx={{ direction: locale === "ar" ? "rtl" : "ltr" }}
      >
        <InputLabel id="city-select-label">{t("city")}</InputLabel>
        <Select
          labelId="city-select-label"
          id="city-select"
          value={value}
          label={t("city")}
          onChange={(e) => onChange(e.target.value)}
          MenuProps={{
            PaperProps: {
              sx: { bgcolor: "#0d47a1", color: "white" },
            },
          }}
          sx={{ color: "white" }}
        >
          {cities.map((city) => (
            <MenuItem key={city.value} value={city.value}>
              {t(`${city.label}`)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
