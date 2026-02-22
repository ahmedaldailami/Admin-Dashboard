export const Initials = ({ content, size }) => {

    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }


    return (
        <div className={`${size} rounded-xl flex items-center justify-center font-extrabold text-2xl`} style={st}>{content}</div>
    )
}