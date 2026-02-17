import { useLocation, useNavigate } from "react-router-dom"
import { ThemeToggle } from "./ThemeToggle"

export const Navbar = ({ PageTitle }) => {
    const loc = useLocation().pathname.slice(1);
    const navigate = useNavigate()

    return (
        <>
            {/*  Top Navbar  */}
            <nav className="navbar flex items-center justify-between flex-wrap gap-5 mb-8">
                <div>
                    <h1 className="page-title text-2xl md:text-3xl font-semibold">{PageTitle}</h1>
                    {loc !== "Dashboard" &&
                        <div className="text-[13px] flex gap-2 py-5 ">
                            <button onClick={() => navigate("/Dashboard")} className="cursor-pointer">Dashboard</button>
                            <span className="text-muted">/</span>
                            <span className="text-muted">{loc}</span>
                        </div>
                    }
                </div>
                <div className="navbar-right flex md:flex-row-reverse flex-wrap items-center gap-3 md:gap-4">

                    <button className="nav-btn size-8 md:size-11 glassy rounded-xl flex justify-center items-center cursor-pointer relative hover:bg-hover hover:border-primary-light ">
                        <svg className="size-5 text-alt-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        <span className="notification-dot absolute top-2.5 right-2.5 size-2 bg-amber-950 rounded-full "></span>
                    </button>
                    <ThemeToggle />

                    {/*         search-box       */}
                    <div className="search-box relative">
                        <svg className="search-icon absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted z-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input type="text" className="search-input w-52 md:w-72 py-3 px-12 glassy rounded-xl text-text text-sm duration-75 placeholder:text-muted focus:outline-0 focus:border-primary-light " placeholder="Search anything..." />
                    </div>
                </div>
            </nav>
        </>
    )
}