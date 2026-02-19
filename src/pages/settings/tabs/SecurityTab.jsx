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
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div className="form-group-settings">
                        <InputField
                            label="First Name"
                            placeholder="Ahmed"
                            id="fName"
                            type="text"
                        />
                    </div>
                    <div className="form-group-settings">
                        <InputField
                            label="Last Name"
                            placeholder="Adnan"
                            id="lName"
                            type="text"
                        />
                    </div>
                    <div className="form-group-settings">
                        {/* Email */}
                        <InputField
                            label="Email Address"
                            placeholder="admin@ahmedadnan.com"
                            id="email"
                            type="text"
                        />
                    </div>
                    <div className="form-group-settings">
                        <InputField
                            label="Phone Number*"
                            placeholder="+967 (772) 554-203"
                            id="Phone"
                            type="tel"
                        />
                    </div>
                </div>
                <div className="form-group-settings full-width">
                    <label className="text-sm font-medium text-alt-text">Bio</label>
                    <textarea className="resize-y min-h-24 w-full px-3 py-4 bg-background rounded-xl placeholder:text-white text-sm outline-0">Dashboard template creator and web design enthusiast. Building beautiful interfaces for modern applications.</textarea>
                </div>



            </div>

            <div className="mb-8">
                <h3 className="settingsTitle">Preferences</h3>
                <SittingsRow title={"Language"} desc={"Select your preferred language"}>
                    <select className="settingsSelect">
                        <option>English (US)</option>
                        <option>English (UK)</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                    </select>
                </SittingsRow>
                <SittingsRow title={"Timezone"} desc={"Set your local timezone"}>
                    <select className="settingsSelect">
                        <option>UTC -08:00 (Pacific)</option>
                        <option>UTC -05:00 (Eastern)</option>
                        <option>UTC +00:00 (London)</option>
                        <option>UTC +01:00 (Berlin)</option>
                        <option>UTC +09:00 (Tokyo)</option>
                    </select>
                </SittingsRow>
                <Switch color="red" />
            </div>

            <div className="flex gap-3 mt-6">
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto gradiant hover:-translate-y-1">Save Changes</button>
                <button className="inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl text-sm font-medium cursor-pointer transition duration-400 w-auto glassy hover:bg-hover ">Cancel</button>
            </div>
        </div>
    )
}