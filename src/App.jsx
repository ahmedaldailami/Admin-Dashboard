import { Sidebar } from "./components/Sidebar"
import { ThemeToggle } from "./components/ThemeToggle"
import { Dashboard } from "./pages/Dashboard"

function App() {

  return (
    <div className=" h-[2000px]">

      {/* <!-- Animated Background --> */}
      <div className="background"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>



      {/* <ThemeToggle /> */}
      <Sidebar />

      <section className="lg:ml-70 p-2 md:p-7 min-h-dvh ">
        <Dashboard />
      </section>

    </div>
  )
}

export default App
