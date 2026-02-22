import { createBrowserRouter } from "react-router";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import SmsSubscription from "./pages/SmsSubscription";
import Home from "./pages/Home";
import ClimateAlerts from "./pages/ClimateAlerts";
import WeatherForecast from "./pages/WeatherForecast";
import FarmingTips from "./pages/FarmingTips";
import Emergency from "./pages/Emergency";
import MarketPrices from "./pages/MarketPrices";
import GovernmentUpdates from "./pages/GovernmentUpdates";
import AgroAssistant from "./pages/AgroAssistant";
import LanguageSettings from "./pages/LanguageSettings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: SignUp,
  },
  {
    path: "/sms-subscription",
    Component: SmsSubscription,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/climate-alerts",
    Component: ClimateAlerts,
  },
  {
    path: "/weather",
    Component: WeatherForecast,
  },
  {
    path: "/farming-tips",
    Component: FarmingTips,
  },
  {
    path: "/emergency",
    Component: Emergency,
  },
  {
    path: "/market-prices",
    Component: MarketPrices,
  },
  {
    path: "/government-updates",
    Component: GovernmentUpdates,
  },
  {
    path: "/agro-assistant",
    Component: AgroAssistant,
  },
  {
    path: "/language-settings",
    Component: LanguageSettings,
  },
]);