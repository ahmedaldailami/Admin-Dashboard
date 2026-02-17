export const SittingsRow = ({ title, desc, children }) => {
    return(
        <div className="flex items-center justify-between py-4 last:border-b-0">
            <div className="flex flex-col gap-1">
                <span className="font-medium text-text">{title}</span>
                <span className="text-[13px] text-muted">{desc}</span>
            </div>
        {children}
        </div>
    )
}