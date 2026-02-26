import { Activity, useState } from "react"
import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"
import { Bar, BarChart, Line, LineChart, Pie, Cell, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { GlassCard } from "../components/GlassCard"
import { ProgressBar } from "../components/ProgressBar"
import { Initials } from "../components/Initials"

export const Analytics = () => {
    const [days, setDays] = useState(30);

    const stats = [
        {
            title: "Page Views",
            value: "1,284,521",
            change: "+ 24.5 %",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-light)" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
            </svg>),
        },
        {
            title: "Unique Visitors",
            value: "452,892",
            change: "+18.3%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>),
        },
        {
            title: "Bounce Rate",
            value: "328%",
            change: "+5.2%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
            </svg>),
        },
        {
            title: "Avg. Session",
            value: "432",
            change: "+12.1%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary-light)" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>),
        },
    ]


    const topPages = [
        {
            page: "/dashboard",
            views: "45,234",
        },
        {
            page: "/products",
            views: "32,934",
        },
        {
            page: "/pricing",
            views: "45,234",
        },
        {
            page: "/about",
            views: "45,234",
        },
        {
            page: "/contact",
            views: "45,234",
        }
    ]


    const Traffic = [
        { day: 1, users: 40 },
        { day: 2, users: 30 },
        { day: 3, users: 45 },
        { day: 4, users: 20 },
        { day: 5, users: 40 },
        { day: 6, users: 30 },
        { day: 7, users: 40 },
        { day: 8, users: 35 },
        { day: 9, users: 30 },
        { day: 10, users: 40 },
        { day: 11, users: 25 },
        { day: 12, users: 27 },
        { day: 13, users: 37 },
        { day: 14, users: 30 },
        { day: 15, users: 45 },
        { day: 16, users: 42 },
        { day: 17, users: 32 },
        { day: 18, users: 36 },
        { day: 19, users: 40 },
        { day: 20, users: 38 },
        { day: 21, users: 27 },
        { day: 22, users: 30 },
        { day: 23, users: 42 },
        { day: 24, users: 28 },
        { day: 25, users: 38 },
        { day: 26, users: 30 },
        { day: 27, users: 40 },
        { day: 28, users: 44 },
        { day: 29, users: 34 },
        { day: 30, users: 42 },
    ];
    const TrafficData = Traffic.splice(0, days);


    const datax = [
        { name: "Organic Search", value: 50 },
        { name: "Social Media", value: 30 },
        { name: "Direct Traffic", value: 20 },
    ];

    const COLORS = ["var(--color-primary)", "var(--color-primary-light)", "var(--color-background)"];


    return (
        <>
            {/*  Top Navbar  */}
            <Navbar PageTitle={"Analytics"} />
            {/*     Stats Cards    */}
            <section className="stats-grid grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-7">

                {stats.map((e) => {
                    return (
                        <GlassCard3D stat={e} key={e.title} />
                    )
                })}
            </section>


            <section className="content-grid grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 mb-[30px]">
                {/*  Chart Card  Traffic Overview */}
                <div className="glass-card min-h-96">
                    <div className="card-header">
                        <div>
                            <h2 className="card-title">Traffic Overview</h2>
                            <p className="card-subtitle">Daily visitors and page views</p>
                        </div>
                        <div className="card-actions flex gap-2">
                            <button className={`card-btn ${days === 7 && "bg-hover border-primary-light text-text"}`} onClick={() => setDays(7)}>7 Days</button>
                            <button className={`card-btn ${days === 30 && "bg-hover border-primary-light text-text"}`} onClick={() => setDays(30)}>30 Days</button>
                            <button className={`card-btn ${days === 90 && "bg-hover border-primary-light text-text"}`} onClick={() => setDays(90)}>90 Days</button>
                        </div>
                    </div>



                    <div className="overflow-x-auto">
                        <ResponsiveContainer width="700" height={250}>
                            <BarChart data={TrafficData}>
                                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--color-muted)" />
                                <YAxis tick={{ fontSize: 12 }} stroke="var(--color-muted)" />
                                <Tooltip />
                                <Bar dataKey="users" fill="var(--color-primary)" radius={[12, 12]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                </div>

                {/*       Top Pages    */}
                <div className="glass-card activity-card max-h-[380px] flex flex-col">
                    <div className="card-header">
                        <div>
                            <h2 className="card-title">Top Pages</h2>
                            <p className="card-subtitle">Most visited pages</p>
                        </div>
                    </div>

                    <div className="activity-list flex-1 overflow-y-auto -mx-[10px] px-[10px]">
                        {topPages.map((e, key) => {
                            return (
                                <div key={key} className="activity-item flex items-start gap-[14px] py-[14px] border-b border-glass-border">
                                    < Initials content={++key} size={"size-10 text-sm font-semibold"} />
                                    <div className="activity-content">
                                        <p className="activity-text text-sm text-text font-medium mb-1">{e.page}</p>
                                        <span className="activity-time text-xs text-muted">{e.views} views</span>
                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </section>







            <section className="content-grid grid grid-cols-1 xl:grid-cols-3 gap-6 mb-[30px]">
                <GlassCard title={"Devices"} subtitle={"Traffic by device type"}>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={datax}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={4}
                                dataKey="value"
                            >
                                {datax.map((entry, index) => (
                                    <Cell key={index} fill={COLORS[index]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                </GlassCard>

                <GlassCard title={"Browsers"} subtitle={"Traffic by browser"}>
                    <ProgressBar label={"Chrome"} value={64} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Safari"} value={22} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Firefox"} value={8} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Edge"} value={6} color={"var(--color-secondary)"} />
                </GlassCard>

                <GlassCard title={"Countries"} subtitle={"Top traffic sources"}>
                    <ProgressBar label={"🇺🇸 United States"} value={38} color={"var(--color-secondary)"} />
                    <ProgressBar label={"🇬🇧 United Kingdom"} value={18} color={"var(--color-secondary)"} />
                    <ProgressBar label={"🇩🇪 Germany"} value={12} color={"var(--color-secondary)"} />
                    <ProgressBar label={"🇨🇦 Canada"} value={9} color={"var(--color-secondary)"} />

                </GlassCard>
            </section>






        </>
    )
}