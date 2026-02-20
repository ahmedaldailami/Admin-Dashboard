import InputField from "../../../components/failds/InputField"
import Switch from "../../../components/failds/switch"
import { SittingsRow } from "../../../components/SittingsRow"

export const NotificationsTab = () => {


    return (
        <div className="settings-tab-content active" id="tab-profile">
            {/*    start Notifications Tab        */}

            <div className="mb-8">
                <h3 className="settingsTitle">Email Notifications</h3>

                <SittingsRow title={"Account Activity"} desc={"Get notified about sign-ins and security changes"}>
                    <Switch color="primary" />
                </SittingsRow>

                <SittingsRow title={"New Features"} desc={"Learn about new features and updates"}>
                    <Switch color="primary" />
                </SittingsRow>


                <SittingsRow title={"Weekly Reports"} desc={"Receive weekly analytics summary"}>
                    <Switch color="primary" />
                </SittingsRow>

                <SittingsRow title={"Marketing Emails"} desc={"Receive news about promotions and offers"}>
                    <Switch color="primary" />
                </SittingsRow>

            </div>



            <div className="mb-8">
                <h3 className="settingsTitle">Push Notifications</h3>
                <SittingsRow title={"Desktop Notifications"} desc={"Show notifications on your desktop"}>
                    <Switch color="primary" />
                </SittingsRow>

                <SittingsRow title={"Mobile Push"} desc={"Receive push notifications on mobile"}>
                    <Switch color="primary" />
                </SittingsRow>


                <SittingsRow title={"Sound"} desc={"Play sound for notifications"}>
                    <Switch color="primary" />
                </SittingsRow>

            </div>

            <div className="flex gap-3 mt-6">
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Save Performance</button>
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Reset To Default</button>
            </div>
        </div>
    )
}