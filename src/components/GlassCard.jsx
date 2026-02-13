// import { Children } from "react"

export const GlassCard = ({ title, subtitle, children }) => {
    return (
        <div className="glass-card activity-card max-h-[380px] flex flex-col">
            <div className="card-header">
                <div>
                    <h2 className="card-title">{title}</h2>
                    <p className="card-subtitle">{subtitle}</p>
                </div>
            </div>

            {children}
        </div>
    )
}