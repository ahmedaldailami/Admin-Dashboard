import { Route, Routes, useLocation } from "react-router-dom"
import { Sidebar } from "./components/Sidebar"
import { Dashboard } from "./pages/Dashboard"
import { Analytics } from "./pages/Analytics"
import { Users } from "./pages/Users"
import { Settings } from "./pages/settings/Settings"
import { Register } from "./pages/Register"
import { ProfileTab } from "./pages/settings/tabs/ProfileTab"
import { SecurityTab } from "./pages/settings/tabs/SecurityTab"
import { NotificationsTab } from "./pages/settings/tabs/NotificationsTab"
import { AppearanceTab } from "./pages/settings/tabs/AppearanceTab"
import { BillingTab } from "./pages/settings/tabs/BillingTab"
import { Login } from "./pages/Login.jsx"
import { AnimatePresence } from "motion/react"
import { PageWrapper } from "./animations/PageWrapper.jsx"

function App() {

  const loc = useLocation().pathname.slice(1);

  return (
    <div className="">

      {/* <!-- Animated Background --> */}
      <div className="background"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>


      {loc !== "Login" && loc !== "Register" && <Sidebar />}

      <section className={`${loc !== "Login" && loc !== "Register" && "lg:ml-70"} p-2 md:p-7 min-h-dvh `}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="*" element={<PageWrapper><Dashboard /></PageWrapper>} />
            <Route path="/Analytics" element={<PageWrapper><Analytics /></PageWrapper>} />
            <Route path="Users" element={<PageWrapper><Users /></PageWrapper>} />

            <Route path="/Settings" element={<Settings />}>
              <Route index element={<ProfileTab />} />
              <Route path="*" element={<ProfileTab />} />
              <Route path="Security" element={<SecurityTab />} />
              <Route path="Notifications" element={<NotificationsTab />} />
              <Route path="Appearance" element={<AppearanceTab />} />
              <Route path="Billing" element={<BillingTab />} />
            </Route>

            <Route path="Register" element={<PageWrapper><Register /></PageWrapper>} />
            <Route path="Login" element={<PageWrapper><Login /></PageWrapper>} />
          </Routes>
        </AnimatePresence>

      </section>

    </div>
  )
}

export default App
