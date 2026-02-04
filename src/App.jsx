import { Sidebar } from "./components/Sidebar"
import { ThemeToggle } from "./components/ThemeToggle"

function App() {

  return (
    <div className="container h-[2000px]">

      {/* <!-- Animated Background --> */}
      <div className="background"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>



      <ThemeToggle />
      <Sidebar />

    </div>
  )
}

export default App
