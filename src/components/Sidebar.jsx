import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Initials } from "./Initials";


export const Sidebar = () => {

    const [open, setOpen] = useState(true);

    const lo = useLocation().pathname.slice(1);
    const navMenu = [
        {
            link: "",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>),
            title: "Dashboard",
            new: false,
        },
        {
            link: "Analytics",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
            ),
            title: "Analytics",
            new: true,
        },
        {
            link: "Users",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            ),
            title: "Users",
            new: false,
        },
        {
            link: "Settings",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            ),
            title: "Settings",
            new: false,
        }
    ]

    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }
    const logo = {
        background: "linear-gradient(135deg, var(--color-primary-light), var(--color-secondary))",
        backgroundClip: "text",
        textFillColor: "transparent",
    }


    return (
        <>
            <aside className={`sm:none lg:block w-70 p-6 glassy fixed left-0 top-0 h-full  z-50 transition-all duration-175  overflow-y-scroll " style={{ scrollbarWidth: "none" }} id="sidebar ${open ? "translate-x-0" : "-translate-x-96 lg:-translate-x-0"}`}>
                {/*           start  sidebar header             */}
                <div className="flex items-center gap-3 pb-7 mb-7 border-b">
                    < Initials content={"P"} size={"size-11"} />

                    <span className="text-2xl font-bold " style={logo}>PerfectDash</span>
                </div>
                {/*           end  sidebar header             */}


                <ul className="">
                    <li className="nav-section mb-6">
                        <span className="nav-section-title text-xs font-semibold uppercase text-muted mb-3 pl-4">Main Menu</span>
                        <ul>

                            {navMenu.map((e) => {
                                return (
                                    <li key={e.title} className="nav-item mb-1" >
                                        <Link to={e.link} className={`nav-link flex items-center gap-3.5 px-5 py-3.5 rounded-xl text-alt-text hover:item-hover active:item-hover  ${e.link === lo ? "item-hover" : ""}`}>
                                            {e.icon}
                                            {e.title}
                                            {e.new ? (<span className="nav-badge ml-auto gradiant text-white text-xs font-semibold px-2 py-1 rounded-2xl">New</span>) : (<></>)}
                                        </Link>
                                    </li>
                                )
                            })
                            }
                        </ul>
                    </li>


                    <li className="nav-section">
                        <span className="nav-section-title text-xs font-semibold uppercase text-muted mb-3 pl-4">Account</span>
                        <ul>
                            <li className="nav-item  mb-1">
                                <Link to="Register" className="nav-link  flex items-center gap-3.5 px-5 py-3.5 rounded-xl text-alt-text hover:item-hover active:item-hover">
                                    <svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                        <polyline points="16 17 21 12 16 7" />
                                        <line x1="21" y1="12" x2="9" y2="12" />
                                    </svg>
                                    Logout
                                </Link>
                            </li>
                        </ul>
                    </li>
                </ul >


                {/*  start Sidebar User Profile  */}
                <div className="sidebar-footer pt-5 border-t" >
                    <div className="user-profile flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors duration-300 hover:item-hover">
                        {/* <div className="user-avatar w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-lg bg-amber-600">M.P</div> */}
                        < Initials content={"M.P"} size={"size-11 !text-sm"} />
                        <div className="user-info">
                            <div className="user-name font-medium text-sm">Mr.Perfect</div>
                            <div className="user-role text-xs text-muted">Administrator</div>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div >
                {/*  end Sidebar User Profile  */}
            </aside >
            {/*  Mobile Menu Toggle */}
            <button className="mobile-menu-toggle flex items-center justify-center fixed bottom-6 right-6 size-14 rounded-2xl cursor-pointer z-[100] bg-amber-600 lg:hidden " style={{ boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)" }} onClick={() => { setOpen((prev) => !prev) }}>
                <svg className="size-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button >
        </>
    )
}