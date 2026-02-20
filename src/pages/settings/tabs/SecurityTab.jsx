import InputField from "../../../components/failds/InputField"
import Switch from "../../../components/failds/switch"
import { SittingsRow } from "../../../components/SittingsRow"

export const SecurityTab = () => {

    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }

    return (
        <div className="settings-tab-content active" id="tab-profile">
            {/*    start  settings-section        */}
            <div className="mb-8">
                <h3 className="settingsTitle">Change Password</h3>
                <div className="mb-5">
                    <InputField
                        label="Current Password"
                        placeholder="Enter Current Password"
                        id="URpassword"
                        type="password"
                    />
                    <div className="grid grid-cols-2 gap-5 mt-5">
                        <InputField
                            label="New Password"
                            placeholder="Enter New Password"
                            id="Npassword"
                            type="password"
                        />
                        {/* Email */}
                        <InputField
                            label="Confirm New Password"
                            placeholder="Confirm New Password"
                            id="Cpaassword"
                            type="password"
                        />
                    </div>
                </div>


            </div>

            <div className="mb-8">
                <h3 className="settingsTitle">Two-Factor Authentication</h3>



                <SittingsRow title={"Enable 2FA"} desc={"Add an extra layer of security to your account"}>
                    <Switch color="primary" />
                </SittingsRow>

                <SittingsRow title={"SMS Authentication"} desc={"Receive codes via SMS"}>
                    <Switch color="primary" />
                </SittingsRow>


                <SittingsRow title={"Authenticator App"} desc={"Use Google Authenticator or similar"}>
                    <Switch color="primary" />
                </SittingsRow>

            </div>



            <div className="mb-8">
                <h3 className="settingsTitle">Active Sessions</h3>

                <SittingsRow title={"Chrome on MacOS"} desc={"San Francisco, CA • Current session"}>
                    <Switch color="primary" />
                </SittingsRow>

                <SittingsRow title={"Safari on iPhone"} desc={"San Francisco, CA • 2 hours ago"}>
                    <Switch color="primary" />
                </SittingsRow>


                <SittingsRow title={"Firefox on Windows"} desc={"New York, NY • 3 days ago"}>
                    <Switch color="primary" />
                </SittingsRow>

            </div>

            <div className="flex gap-3 mt-6">
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Update Password</button>
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Cancel</button>
            </div>
        </div>
    )
}