import { Route, Routes, useLocation } from "react-router-dom"
// import { lazy, Suspense } from "react"
import { AnimatePresence } from "motion/react"

// const { Dashboard } = lazy(() => import("./pages/Dashboard.jsx"))
// const { Sidebar } = lazy(() => import("./components/Sidebar.jsx"))
// const { Analytics } = lazy(() => import("./pages/Analytics.jsx"))
// const { Users } = lazy(() => import("./pages/Users.jsx"))
// const { Settings } = lazy(() => import("./pages/settings/Settings.jsx"))
// const { Register } = lazy(() => import("./pages/Register.jsx"))
// const { Login } = lazy(() => import("./pages/Login.jsx"))
// const { ProfileTab } = lazy(() => import("./pages/settings/tabs/ProfileTab.jsx"))
// const { SecurityTab } = lazy(() => import("./pages/settings/tabs/SecurityTab.jsx"))
// const { NotificationsTab } = lazy(() => import("./pages/settings/tabs/NotificationsTab.jsx"))
// const { AppearanceTab } = lazy(() => import("./pages/settings/tabs/AppearanceTab.jsx"))
// const { BillingTab } = lazy(() => import("./pages/settings/tabs/BillingTab.jsx"))

import { PageWrapper } from "./animations/PageWrapper.jsx"
import { Sidebar } from "./components/Sidebar.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Analytics } from "./pages/Analytics.jsx";
import { Users } from "./pages/Users.jsx";
import { Settings } from "./pages/settings/Settings.jsx";
import { ProfileTab } from "./pages/settings/tabs/ProfileTab.jsx";
import { SecurityTab } from "./pages/settings/tabs/SecurityTab.jsx";
import { NotificationsTab } from "./pages/settings/tabs/NotificationsTab.jsx";
import { AppearanceTab } from "./pages/settings/tabs/AppearanceTab.jsx";
import { BillingTab } from "./pages/settings/tabs/BillingTab.jsx";
import { Register } from "./pages/Register.jsx";
import { Login } from "./pages/Login.jsx";
import { RequireAuth } from "./auth/RequireAuth.jsx";
import { ContextProvider } from "./auth/Auth.jsx";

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
        <ContextProvider>

          <AnimatePresence mode="wait">
            {/* <Suspense fallback={<div>Loading . . .</div>}> */}
            <Routes location={location} key={location.pathname}>

              <Route path="*"
                element={
                  <RequireAuth>
                    <PageWrapper><Dashboard /></PageWrapper>
                  </RequireAuth>} />

              <Route path="/Analytics"
                element={
                  <RequireAuth>
                    <PageWrapper><Analytics /></PageWrapper>
                  </RequireAuth>} />

              <Route path="Users" element={
                <RequireAuth>
                  <PageWrapper><Users /></PageWrapper>
                </RequireAuth>} />

              <Route path="/Settings" element={<RequireAuth><Settings /></RequireAuth>}>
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
            {/* </Suspense> */}
          </AnimatePresence>

        </ContextProvider>

      </section>

    </div>
  )
}

export default App
