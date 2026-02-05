import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"

export const Dashboard = () => {
    const stats = [
        {
            title: "Total Revenue",
            value: "$84,254",
            change: " +12.5%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>),
        },
        {
            title: "Active Users",
            value: "24,521",
            change: "+8.2%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>),
        },
        {
            title: "Total Orders",
            value: "8,461",
            change: "-3.1%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>),
        },
        {
            title: "Conversion Rate",
            value: "3.24%",
            change: " +2.4%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>),
        },
    ]



    return (
        <>
            {/*  Top Navbar  */}
            <Navbar />

            <section className="stats-grid grid grid-cols-4 gap-6 mb-7">

                {stats.map((e) => {
                    return (
                        <GlassCard3D stat={e} key={e.title} />
                    )
                })}
            </section>
        </>
    )
}