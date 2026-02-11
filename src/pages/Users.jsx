import { Activity } from "react"
import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"

export const Users = () => {
    const stats = [
        {
            title: "Total Users",
            value: "24,521",
            change: "+8.2%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-light)" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
            </svg>),
        },
        {
            title: "Active Now",
            value: "1,234",
            change: "+12.5%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>),
        },
        {
            title: "New Today",
            value: "156",
            change: "-3.1%",
            icon: (<svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
            </svg>),
        },
        {
            title: "Premium Users",
            value: "4,892",
            change: "+18.7%",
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



    return (
        <>
            {/*  Top Navbar  */}
            <Navbar PageTitle="Users" />
            {/*     Stats Cards    */}
            <section className="stats-grid grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-7">

                {stats.map((e) => {
                    return (
                        <GlassCard3D stat={e} key={e.title} />
                    )
                })}
            </section>




            {/* Data Table   Recent Transactions */}
            <section className="glass-card">
                <div className="card-header">
                    <div>
                        <h2 className="card-title">All Users</h2>
                        <p className="card-subtitle">Manage your user base</p>
                    </div>
                    <div className="card-actions flex gap-2">
                        <button className="card-btn"><span className="text-xl mr-2">+ </span> Add Users</button>
                        <button className="card-btn">Export</button>
                    </div>
                </div>

                <div className="table-wrapper overflow-x-auto -mx-[10px] px-[10px]">
                    <table className="data-table w-full min-w-[700px] border-collapse">
                        <thead className="text-left text-[12px] uppercase tracking-wide text-muted border-b ">
                            <tr className="*:p-4">
                                <th>User</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Joined</th>
                                <th>Last Active</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>
                                    <div className="table-user flex items-center gap-3">
                                        <div className="table-avatar size-[38px] rounded-[10px] flex items-center justify-center font-semibold text-[13px]" style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}>JD</div>
                                        <div className="table-user-info flex flex-col">
                                            <span className="table-user-name text-text font-medium">John Doe</span>
                                            <span className="table-user-email text-xs text-muted">john@example.com</span>
                                        </div>
                                    </div>
                                </td>
                                <td>Administrator</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Active</span>
                                </td>
                                <td>Jan 15, 2025</td>
                                <td><span className="table-amount font-mono font-semibold text-text">20 mins ago</span></td>
                                <td>
                                    <span className="card-btn">
                                        Edit
                                    </span>
                                </td>
                            </tr>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>
                                    <div className="table-user flex items-center gap-3">
                                        <div className="table-avatar size-[38px] rounded-[10px] flex items-center justify-center font-semibold text-[13px]" style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}>JD</div>
                                        <div className="table-user-info flex flex-col">
                                            <span className="table-user-name text-text font-medium">John Doe</span>
                                            <span className="table-user-email text-xs text-muted">john@example.com</span>
                                        </div>
                                    </div>
                                </td>
                                <td>Administrator</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Active</span>
                                </td>
                                <td>Jan 15, 2025</td>
                                <td><span className="table-amount font-mono font-semibold text-text">20 mins ago</span></td>
                                <td>
                                    <span className="card-btn">
                                        Edit
                                    </span>
                                </td>
                            </tr>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>
                                    <div className="table-user flex items-center gap-3">
                                        <div className="table-avatar size-[38px] rounded-[10px] flex items-center justify-center font-semibold text-[13px]" style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}>JD</div>
                                        <div className="table-user-info flex flex-col">
                                            <span className="table-user-name text-text font-medium">John Doe</span>
                                            <span className="table-user-email text-xs text-muted">john@example.com</span>
                                        </div>
                                    </div>
                                </td>
                                <td>Administrator</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Active</span>
                                </td>
                                <td>Jan 15, 2025</td>
                                <td><span className="table-amount font-mono font-semibold text-text">20 mins ago</span></td>
                                <td>
                                    <span className="card-btn">
                                        Edit
                                    </span>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                </div>
            </section>






        </>
    )
}