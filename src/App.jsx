import { Route, Routes } from "react-router-dom"
import { Sidebar } from "./components/Sidebar"
import { Dashboard } from "./pages/Dashboard"
import { Analytics } from "./pages/Analytics"
import { Users } from "./pages/Users"
import { Settings } from "./pages/settings/Settings"
import { Register } from "./pages/Register"

function App() {

  return (
    <div className="">

      {/* <!-- Animated Background --> */}
      <div className="background"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>



      {/* <ThemeToggle /> */}
      <Sidebar />

      <section className="lg:ml-70 p-2 md:p-7 min-h-dvh ">
        <Routes>
          <Route path="*" element={<Dashboard />} />
          <Route path="Analytics" element={<Analytics />} />
          <Route path="Users" element={<Users />} />
          <Route path="Settings" element={<Settings />} />
          <Route path="Login" element={<Register />} />
        </Routes>
      </section>

    </div>
  )
}

export default App
