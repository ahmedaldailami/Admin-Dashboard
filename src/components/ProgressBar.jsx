
export const ProgressBar = ({ label, value, color }) => {
    return (
        <div className="space-y-1 mx-1 my-4">
            <div className="flex justify-between text-sm mb-2">
                <span>{label}</span>
                <span>{value}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="h-2 rounded-full"
                    style={{ width: `${value}%`, backgroundColor: color }}
                />
            </div>
        </div>
    );
}
