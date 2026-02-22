import InputField from "../../../components/failds/InputField"
import Switch from "../../../components/failds/switch"
import { SittingsRow } from "../../../components/SittingsRow"

export const ProfileTab = () => {

    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }

    return (
        <div className="settings-tab-content active" id="tab-profile">
            <div className="profile-header flex items-center gap-6 mb-8">
                <div className="profile-avatar-large size-24 rounded-2xl flex items-center justify-center font-bold text-3xl relative" style={st}>
                    MR.P
                    <div className="profile-avatar-edit absolute -bottom-2 -right-2 size-8 glassy flex items-center justify-center cursor-pointer hover:bg-hover ">
                        <svg className="size-4 text-alt-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                    </div>
                </div>
                <div className="profile-info">
                    <h2 className=" text-2xl font-semibold mb-1.5">TemplateMo</h2>
                    <p className="text-muted text-sm">admin@templatemo.com • Administrator</p>
                </div>
            </div>
            {/*    start  settings-section        */}
            <div className="mb-8">
                <h3 className="settingsTitle">Profile Information</h3>
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div className="form-group-settings">
                        <InputField
                            label="First Name"
                            placeholder="Ahmed"
                            id="fName"
                            type="text"
                            extra="*:placeholder:!text-white"
                        />
                    </div>
                    <div className="form-group-settings">
                        <InputField
                            label="Last Name"
                            placeholder="Adnan"
                            id="lName"
                            type="text"
                            extra="*:placeholder:!text-white"
                        />
                    </div>
                    <div className="form-group-settings">
                        {/* Email */}
                        <InputField
                            label="Email Address"
                            placeholder="admin@ahmedadnan.com"
                            id="email"
                            type="text"
                            extra="*:placeholder:!text-white"
                        />
                    </div>
                    <div className="form-group-settings">
                        <InputField
                            label="Phone Number*"
                            placeholder="+967 (772) 554-203"
                            id="Phone"
                            type="tel"
                            extra="*:placeholder:!text-white"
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