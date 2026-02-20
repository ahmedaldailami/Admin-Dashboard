import { Activity } from "react"
import { GlassCard3D } from "../../components/GlassCard3D"
import { Navbar } from "../../components/Navbar"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { PieChart, Pie, Cell } from "recharts";

import { GlassCard } from "../../components/GlassCard"
import { ProgressBar } from "../../components/ProgressBar";
import { SittingsRow } from "../../components/SittingsRow";
import InputField from "../../components/failds/InputField";
import Radio from "../../components/failds/radio";
import Switch from "../../components/failds/switch";
import { ProfileTab } from "./tabs/ProfileTab";
import { Route, Routes } from "react-router-dom";
import { SecurityTab } from "./tabs/SecurityTab";
import { NotificationsTab } from "./tabs/NotificationsTab";
import { AppearanceTab } from "./tabs/AppearanceTab";
import { BillingTab } from "./tabs/BillingTab";

export const Settings = () => {


    const navMenu = [
        {
            link: "Profile",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>),
            title: "Profile",
            new: false,
        },
        {
            link: "Security",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            ),
            title: "Security",
            new: false,
        },
        {
            link: "Notifications",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            ),
            title: "Notifications",
            new: false,
        },
        {
            link: "Appearance",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" />
                <path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" />
            </svg>
            ),
            title: "Appearance",
            new: true,
        },
        {
            link: "Billing",
            icon: (<svg className="nav-icon w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            ),
            title: "Billing",
            new: false,
        }
    ]



    return (
        <>
            {/*  Top Navbar  */}
            <Navbar PageTitle="Settings" />
            <section className="content-grid grid grid-cols-1 lg:grid-cols-[2fr_4fr] xl:grid-cols-[1fr_4fr] gap-6 mb-[30px]">

                {/*           start     navMenu       */}
                <GlassCard>
                    <ul>
                        {navMenu.map((e) => {
                            return (
                                <li key={e.title} className="nav-item mb-2" >
                                    <a href={e.link} className="nav-link flex items-center gap-3.5 px-5 py-3.5 rounded-xl text-md text-alt-text hover:item-hover active:item-hover">
                                        {e.icon}
                                        {e.title}
                                        {e.new ? (<span className="gradiant ml-auto text-white text-xs font-semibold px-2 py-1 rounded-2xl">New</span>) : (<></>)}
                                    </a>
                                </li>
                            )
                        })
                        }
                    </ul>
                </GlassCard>
                {/*           end     navMenu       */}


                <GlassCard>
                    {/* <!-- Profile Tab --> */}
                    {/* <Routes>
                        <Route path="profile" element={<ProfileTab />} />
                    </Routes> */}

                    {/* <SecurityTab /> */}
                    {/* <NotificationsTab /> */}
                    {/* <AppearanceTab /> */}
                    <BillingTab />

                </GlassCard>
            </section>

        </>
    )
}