import { GlassCard } from "../../../components/GlassCard"
import { SittingsRow } from "../../../components/SittingsRow"

export const BillingTab = () => {


    return (
        <div className="settings-tab-content active" id="tab-profile">
            {/*    start Notifications Tab        */}

            <div className="mb-8">
                <h3 className="settingsTitle">Current Plan</h3>
                <GlassCard>
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-bold text-2xl">Pro Plan</h4>
                            <p className="text-muted">Billed monthly</p>
                        </div>

                        <div>
                            <span className="text-4xl font-bold">$29</span>
                            <span className="text-muted"> /month</span>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button className="inline-flex items-center justify-center gap-2.5 py-2.5 px-6 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Upgrade Plan</button>
                        <button className="inline-flex items-center justify-center gap-2.5 py-2.5 px-6 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Cancel Subscription</button>
                    </div>
                </GlassCard>
            </div>



            <div className="mb-8">
                <h3 className="settingsTitle">Payment Method</h3>
                <SittingsRow title={"Visa ending in 4242 Expires 12/2026"} desc={"Reduce spacing for more content"}>
                    <button className="inline-flex items-center justify-center py-1.5 px-2 rounded-xl text-xs font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Edit</button>
                </SittingsRow>
                <button className="inline-flex items-center justify-center gap-2.5 py-2.5 px-6 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">+ Add Payment Method</button>

            </div>

            <div className="mb-8">
                <h3 className="settingsTitle">Billing History</h3>
                <div className="table-wrapper overflow-x-auto -mx-[10px] px-[10px]">
                    <table className="data-table w-full min-w-[700px] border-collapse">
                        <thead className="text-left text-[12px] uppercase tracking-wide text-muted border-b ">
                            <tr className="*:p-4">
                                <th>Date</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Invoice</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>Jan 15, 2025</td>
                                <td>Pro Plan - Monthly</td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td>Download</td>
                            </tr>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>Jan 15, 2025</td>
                                <td>Pro Plan - Monthly</td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td>Download</td>
                            </tr>
                            <tr className="transition hover:bg-hover *:p-4 text-sm text-alt-text text-left">
                                <td>Jan 15, 2025</td>
                                <td>Pro Plan - Monthly</td>
                                <td><span className="table-amount font-mono font-semibold text-text">$299.00</span></td>
                                <td>
                                    <span className="status-badge completed inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.15)] text-green-500 ">
                                        <span className="size-1.5 rounded-full bg-amber-300"></span>
                                        Completed</span>
                                </td>
                                <td>Download</td>
                            </tr>

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}