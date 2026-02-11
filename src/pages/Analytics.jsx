import { Activity } from "react"
import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export const Analytics = () => {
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


    const data = [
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
                            <button className="card-btn">7 Days</button>
                            <button className="card-btn">30 Days</button>
                            <button className="card-btn">90 Days</button>
                        </div>
                    </div>



                    <div className="overflow-x-auto">
                        <ResponsiveContainer width="700" height={250}>
                            <BarChart data={data}>
                                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--color-muted)" />
                                <YAxis tick={{ fontSize: 12 }} stroke="var(--color-muted)" />
                                <Tooltip />
                                <Bar dataKey="users" fill="var(--color-primary)" radius={[12, 12]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>


{/* 
                    <div className="chart-wrapper overflow-x-auto -mx-[10px] px-[10px]">
                        <div className="chart-containe relative flex h-[250px] min-w-[500px]">
                            <div className="chart-y-axis flex flex-col justify-between py-5 pr-3 text-right font-mono text-[11px] text-muted">
                                <span>$50K</span>
                                <span>$40K</span>
                                <span>$30K</span>
                                <span>$20K</span>
                                <span>$10</span>
                                <span>$0</span>
                            </div>
                            <div className="chart-placeholder flex-1 flex items-end justify-between gap-2 py-5 border-l pl-3">
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-emerald" style={{ height: "120px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Jan</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-gold" style={{ height: "160px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Feb</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-coral" style={{ height: "90px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Mar</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-teal" style={{ height: "140px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Apr</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-amber" style={{ height: "180px" }}></div><span className="chart-label text-[11px] text-muted font-medium">May</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-emerald" style={{ height: "130px" }}></div><span className="chart-label text-[11px] text-muted font-mediuM>">Jun</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-gold" style={{ height: "170px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Jul</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-coral" style={{ height: "150px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Aug</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-teal" style={{ height: "190px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Sep</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-amber" style={{ height: "140px" }}></div><span className="chart-label text-[11px]  text-muted font-medium">Oct</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-emerald" style={{ height: "175px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Nov</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-gold" style={{ height: "200px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Dec</span></div>
                            </div>
                        </div>
                    </div> */}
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
                                    <div className="activity-avatar  w-10 h-10 rounded-[10px] flex items-center justify-center font-semibold text-sm shrink-0 bg-amber-400 ">{++key}</div>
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


            {/* Data Table   Recent Transactions */}
            <section className="glass-card">
                <div className="card-header">
                    <div>
                        <h2 className="card-title">Recent Transactions</h2>
                        <p className="card-subtitle">Latest orders and payments</p>
                    </div>
                    <div className="card-actions flex gap-2">
                        <button className="card-btn">View All</button>
                        <button className="card-btn">Export</button>
                    </div>
                </div>

                <div className="table-wrapper overflow-x-auto -mx-[10px] px-[10px]">
                    <table className="data-table w-full min-w-[700px] border-collapse">
                        <thead className="text-left text-[12px] uppercase tracking-wide text-muted border-b ">
                            <tr className="*:p-4">
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Amount</th>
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
                                <td>Premium Plan</td>
                                <td>Jan 15, 2025</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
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
                                <td>Premium Plan</td>
                                <td>Jan 15, 2025</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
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
                                <td>Premium Plan</td>
                                <td>Jan 15, 2025</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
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
                                <td>Premium Plan</td>
                                <td>Jan 15, 2025</td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
                            </tr>
                            {/* <tr>
                                    <td><div className="table-user"><div className="table-avatar" style="background: linear-gradient(135deg, var(--gold), var(--amber));">AS</div><div className="table-user-info"><span className="table-user-name">Anna Smith</span><span className="table-user-email">anna@example.com</span></div></div></td>
                                    <td>Enterprise License</td>
                                    <td>Jan 14, 2025</td>
                                    <td><span className="status-badge processing">Processing</span></td>
                                    <td><span className="table-amount">$1,499.00</span></td>
                                </tr>
                                <tr>
                                    <td><div className="table-user"><div className="table-avatar" style="background: linear-gradient(135deg, var(--success), var(--emerald));">MJ</div><div className="table-user-info"><span className="table-user-name">Mike Johnson</span><span className="table-user-email">mike@example.com</span></div></div></td>
                                    <td>Team Bundle</td>
                                    <td>Jan 13, 2025</td>
                                    <td><span className="status-badge completed">Completed</span></td>
                                    <td><span className="table-amount">$599.00</span></td>
                                </tr>
                                <tr>
                                    <td><div className="table-user"><div className="table-avatar" style="background: linear-gradient(135deg, var(--coral), var(--gold));">EW</div><div className="table-user-info"><span className="table-user-name">Emily White</span><span className="table-user-email">emily@example.com</span></div></div></td>
                                    <td>Starter Plan</td>
                                    <td>Jan 12, 2025</td>
                                    <td><span className="status-badge pending">Pending</span></td>
                                    <td><span className="table-amount">$49.00</span></td>
                                </tr>
                                <tr>
                                    <td><div className="table-user"><div className="table-avatar" style="background: linear-gradient(135deg, var(--emerald), var(--gold));">RB</div><div className="table-user-info"><span className="table-user-name">Robert Brown</span><span className="table-user-email">robert@example.com</span></div></div></td>
                                    <td>Pro Annual</td>
                                    <td>Jan 11, 2025</td>
                                    <td><span className="status-badge completed">Completed</span></td>
                                    <td><span className="table-amount">$199.00</span></td>
                                </tr> */}
                        </tbody>
                    </table>
                </div>
            </section>






        </>
    )
}