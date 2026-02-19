import { Activity } from "react"
import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { PieChart, Pie, Cell } from "recharts";

import { GlassCard } from "../components/GlassCard"
import { ProgressBar } from "../components/ProgressBar";
import { SittingsRow } from "../components/SittingsRow";
import InputField from "../components/InputField";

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


    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }

    return (
        <>
            {/*  Top Navbar  */}
            <Navbar PageTitle="Settings" />
            <section className="content-grid grid grid-cols-1 xl:grid-cols-[1fr_4fr] gap-6 mb-[30px]">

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
                    <div className="settings-tab-content active" id="tab-profile">
                        <div className="profile-header flex items-center gap-6 mb-8">
                            <div className="profile-avatar-large size-24 rounded-2xl flex items-center justify-center font-bold text-3xl relative" style={st}>
                                MR.P
                                <div className="profile-avatar-edit absolute -bottom-2 -right-2 size-8 glassy flex items-center justify-center cursor-pointer hover:bg-hover ">
                                    <svg className="size-4 text-alt-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="profile-info">
                                <h2 className=" text-2xl font-semibold mb-1.5">TemplateMo</h2>
                                <p className="text-muted text-sm">admin@templatemo.com • Administrator</p>
                            </div>
                        </div>
                        {/*    start  settings-section        */}
                        <div className="mb-8">
                            <h3 className="settingsTitle">Profile Information</h3>
                            <div className="grid md:grid-cols-2 gap-5 ">
                                <div className="form-group-settings">
                                    <InputField
                                        label="First Name"
                                        placeholder="Ahmed"
                                        id="fName"
                                        type="text"
                                    />
                                </div>
                                <div className="form-group-settings">
                                    <InputField
                                        label="Last Name"
                                        placeholder="Adnan"
                                        id="lName"
                                        type="text"
                                    />
                                </div>
                                <div className="form-group-settings">
                                    {/* Email */}
                                    <InputField
                                        label="Email Address"
                                        placeholder="admin@ahmedadnan.com"
                                        id="email"
                                        type="text"
                                    />
                                </div>
                                <div className="form-group-settings">
                                    <InputField
                                        label="Phone Number*"
                                        placeholder="+967 (772) 554-203"
                                        id="Phone"
                                        type="tel"
                                    />
                                </div>
                                <div className="form-group-settings full-width">
                                    <label>Bio</label>
                                    <textarea>Dashboard template creator and web design enthusiast. Building beautiful interfaces for modern applications.</textarea>
                                </div>
                            </div>



                        </div>

                        <div className="mb-8">
                            <h3 className="settingsTitle">Preferences</h3>
                            <SittingsRow title={"Language"} desc={"Select your preferred language"}>
                                <select className="settingsSelect">
                                    <option>English (US)</option>
                                    <option>English (UK)</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                    <option>German</option>
                                </select>
                            </SittingsRow>
                            <SittingsRow title={"Timezone"} desc={"Set your local timezone"}>
                                <select className="settingsSelect">
                                    <option>UTC -08:00 (Pacific)</option>
                                    <option>UTC -05:00 (Eastern)</option>
                                    <option>UTC +00:00 (London)</option>
                                    <option>UTC +01:00 (Berlin)</option>
                                    <option>UTC +09:00 (Tokyo)</option>
                                </select>
                            </SittingsRow>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Save Changes</button>
                            <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Cancel</button>
                        </div>
                    </div>
                </GlassCard>
            </section>

        </>
    )
}