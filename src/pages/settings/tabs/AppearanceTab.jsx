import Switch from "../../../components/failds/Switch"
import { SittingsRow } from "../../../components/SittingsRow"

export const AppearanceTab = () => {


    return (
        <div className="settings-tab-content active" id="tab-profile">
            {/*    start Notifications Tab        */}

            <div className="mb-8">
                <h3 className="settingsTitle">Theme</h3>

                <SittingsRow title={"Color Mode"} desc={"Choose your preferred color mode"}>
                    <select className="settingsSelect">
                        <option>Dark Mode</option>
                        <option>Light Mode</option>
                        <option>System Dafault</option>
                    </select>
                </SittingsRow>

                <SittingsRow title={"Accent Color"} desc={"Choose your preferred accent color"}>
                    <select className="settingsSelect">
                        <option>Emerold (Default)</option>
                        <option>Blue</option>
                        <option>Orange</option>
                        <option>Pink</option>
                    </select>
                </SittingsRow>

            </div>



            <div className="mb-8">
                <h3 className="settingsTitle">Display</h3>
                <SittingsRow title={"Compact Mode"} desc={"Reduce spacing for more content"}>
                    <Switch color="secondary" />
                </SittingsRow>

                <SittingsRow title={"Animations"} desc={"Enable smooth animations and transitions"}>
                    <Switch color="secondary" />
                </SittingsRow>


                <SittingsRow title={"Blur Effects"} desc={"Enable glassmorphism blur effects"}>
                    <Switch color="secondary" />
                </SittingsRow>

                <SittingsRow title={"Floating Orbs"} desc={"Show animated background orbs"}>
                    <Switch color="secondary" />
                </SittingsRow>

            </div>

            <div className="flex gap-3 mt-6">
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Apply Changes</button>
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Reset To Default</button>
            </div>
        </div>
    )
}