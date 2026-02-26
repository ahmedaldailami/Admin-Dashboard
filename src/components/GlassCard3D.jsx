import { Initials } from "./Initials";

export const GlassCard3D = ({ stat }) => {


    // 3D Tilt Effect

    function initTiltEffect() {
        document.querySelectorAll('.glass-card-3d').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    const st = {
        background: "linear-gradient(135deg, rgba(52, 211, 153, 0.2), rgba(52, 211, 153, 0.05))",
        boxShadow: "0 8px 32px rgba(52, 211, 153, 0.2)"
    }

    return (
        // glass - card glass - card - 3d stat - card
        <div className="glass-card glass-card-3d stat-card" onMouseEnter={() => initTiltEffect()}>
            <div className="stat-card-inner flex items-start justify-between">
                <div className="stat-info">
                    <h3 className="text-sm font-medium text-alt-text mb-2 uppercase">{stat.title}</h3>
                    <div className="stat-value font-mono text-3xl font-bold mb-3 text-primary ">{stat.value}</div>
                    <span className="stat-change inline-flex items-center gap-1 text-xs text-secondary-light font-medium bg-primary/30 px-2.5 py-1 rounded-3xl ">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /></svg>
                        {stat.change}
                    </span>
                </div>
                <div className="stat-icon size-14 rounded-2xl flex items-center justify-center cyan" style={st}>
                    {stat.icon}
                </div>
            </div>
        </div>
    )
}