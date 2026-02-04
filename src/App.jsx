import { ThemeToggle } from "./components/ThemeToggle"

function App() {

  return (
    <div className="container h-[2000px]">

      {/* <!-- Animated Background --> */}
      <div class="background"></div>
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>




      <ThemeToggle />
      <h1 className="text-3xl bg-emerald-light border-4 text text-praimary bg-bg font-bold underline card-hover">Stay Safe!  </h1>

      <p className="bg-background"> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde odio illum repellendus eius doloribus illo nihil, voluptas esse voluptate officiis vel, dolore veritatis optio! Delectus culpa vitae praesentium. Culpa, consequatur.</p>
    </div>
  )
}

export default App
