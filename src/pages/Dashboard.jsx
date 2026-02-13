import { Activity } from "react"
import { GlassCard3D } from "../components/GlassCard3D"
import { Navbar } from "../components/Navbar"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { PieChart, Pie, Cell } from "recharts";

import { GlassCard } from "../components/GlassCard"
import { ProgressBar } from "../components/ProgressBar";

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

    const recentActivity = [
        {
            user: "John Doe",
            Activity: "purchased Premium Plan",
            time: "2 minutes ago",
        },
        {
            user: "Anna Smith",
            Activity: " submitted a support ticket",
            time: "15 minutes ago",
        },
        {
            user: "Mike Johnson",
            Activity: "upgraded subscription",
            time: "1 hour ago",
        },
        {
            user: "Emily White",
            Activity: "completed onboarding",
            time: "2 hours ago",
        },
        {
            user: "Robert Brown",
            Activity: "requested refund",
            time: "3 hours ago",
        }
    ]




    const data = [
        { month: "Jan", users: 40 },
        { month: "Feb", users: 60 },
        { month: "Mar", users: 50 },
        { month: "Apr", users: 80 },
        { month: "May", users: 60 },
        { month: "Jun", users: 80 },
        { month: "Jul", users: 40 },
        { month: "AUg", users: 60 },
        { month: "Sep", users: 20 },
        { month: "Oct", users: 80 },
        { month: "Nov", users: 70 },
        { month: "Des", users: 50 },
    ];



    const datax = [
        { name: "Organic Search", value: 50 },
        { name: "Social Media", value: 30 },
        { name: "Direct Traffic", value: 20 },
    ];

    const COLORS = ["#10B981", "#F59E0B", "#F97316"];




    return (
        <>
            {/*  Top Navbar  */}
            <Navbar PageTitle="Dashboard Overview" />
            {/*     Stats Cards    */}
            <section className="stats-grid grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-7">

                {stats.map((e) => {
                    return (
                        <GlassCard3D stat={e} key={e.title} />
                    )
                })}
            </section>


            <section className="content-grid grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 mb-[30px]">
                {/* <!-- Chart Card --> */}
                <div className="glass-card min-h-96">
                    <div className="card-header">
                        <div>
                            <h2 className="card-title">Revenue Analytics</h2>
                            <p className="card-subtitle">Monthly revenue overview</p>
                        </div>
                        <div className="card-actions flex gap-2">
                            <button className="card-btn">Monthly</button>
                            <button className="card-btn">Weekly</button>
                            <button className="card-btn">Daily</button>
                        </div>
                    </div>


                    <div className="overflow-x-auto">
                        <ResponsiveContainer width="700" height={250}>
                            <BarChart data={data}>
                                <XAxis dataKey="month" stroke="var(--color-muted)" />
                                <YAxis stroke="var(--color-muted)" />
                                {/* <Tooltip /> */}
                                <Bar dataKey="users" fill="var(--color-primary)" radius={[12, 12]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>




                    {/* 
                    <div className="chart-wrapper overflow-x-auto -mx-[10px] px-[10px]">
                        <div className="chart-containe relative flex h-[250px] min-w-[500px]">
                            <div className="chart-y-axis flex flex-col justify-between py-5 pr-3 text-right font-mono text-[11px] text-muted">
                                <span className="">$100K</span>
                                <span>$80K</span>
                                <span>$60K</span>
                                <span>$40K</span>
                                <span>$20K</span>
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
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-emerald" style={{ height: "175px" }}></div><span className="chart-label text-[11px text-muted font-medium">Nov</span></div>
                                <div className="flex flex-col items-center justify-end gap-2 flex-1 h-full"><div className="chart-bar bar-gold" style={{ height: "200px" }}></div><span className="chart-label text-[11px] text-muted font-medium">Dec</span></div>
                                <Bar dataKey="users" />
                            </div>

                        </div>
                    </div> */}
                </div>

                {/* <!-- Activity Feed --> */}
                <div className="glass-card activity-card max-h-[380px] flex flex-col">
                    <div className="card-header">
                        <div>
                            <h2 className="card-title">Recent Activity</h2>
                            <p className="card-subtitle">Latest transactions</p>
                        </div>
                    </div>

                    <div className="activity-list flex-1 overflow-y-auto -mx-[10px] px-[10px]">
                        {recentActivity.map((e) => {
                            return (
                                <div key={e.user} className="activity-item flex items-start gap-[14px] py-[14px] border-b border-glass-border">
                                    <div className="activity-avatar  w-10 h-10 rounded-[10px] flex items-center justify-center font-semibold text-sm shrink-0 bg-amber-400 ">GH</div>
                                    <div className="activity-content">
                                        <p className="activity-text text-sm text-alt-text mb-1"><strong className="text-text font-medium">{e.user}</strong> {e.Activity}</p>
                                        <span className="activity-time text-xs text-muted">{e.time}</span>
                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </section>


            {/* Data Table   Recent Transactions */}
            <section className="glass-card mb-[30px]">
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


            <section className="content-grid grid grid-cols-1 xl:grid-cols-3 gap-6 mb-[30px]">

                <GlassCard title={"Browsers"} subtitle={"Traffic by browser"}>
                    <ProgressBar label={"Chrome"} value={64} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Safari"} value={22} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Firefox"} value={8} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Edge"} value={6} color={"var(--color-secondary)"} />
                </GlassCard>

                <GlassCard title={"Traffic Sources"} subtitle={"User acquisition breakdown"}>
                    {/* <ResponsiveContainer width="100%" height={200}>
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
                    </ResponsiveContainer> */}


                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={datax} dataKey="value" />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>

                </GlassCard>

                <GlassCard title={"Project Progress"} subtitle={"Current sprint status"}>
                    <ProgressBar label={"UI Design"} value={85} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Backend API"} value={62} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Testing"} value={45} color={"var(--color-secondary)"} />
                    <ProgressBar label={"Documentation"} value={28} color={"var(--color-secondary)"} />

                </GlassCard>
            </section>









        </>
    )
}