import { useNavigate } from "react-router-dom"
import InputField from "../components/failds/InputField"
import { GlassCard } from "../components/GlassCard"
import { ThemeToggle } from "../components/ThemeToggle";
import { useState } from "react";
import { useAuth } from "../auth/Auth";

export const Login = () => {
    const auth = useAuth();
    const navigate = useNavigate();
    const [userEmail, setUserEmail] = useState("A@gmail");
    const [userPass, setUserPass] = useState("123");

    const handleLogin = (e) => {
        e.preventDefault();
        auth.login({ email: userEmail, pass: userPass });
        navigate("/", { replace: true })
    }
    const st = {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        boxShadow: "0 8px 32px rgba(5, 150, 105, 0.3)"
    }
    return (
        <div className="w-full max-w-[440px] m-auto">
            <div className=" fixed top-7 right-7 z-50">
                <ThemeToggle />
            </div>
            <GlassCard className="flex justify-center">
                <div className="login-header text-center">
                    <div className="w-18 h-18 m-auto mb-3 rounded-xl flex items-center justify-center font-extrabold text-3xl" style={st}>P</div>
                    <h1 className="login-title text-2xl font-bold py-3">Welcome Back</h1>
                    <p className="login-subtitle text-sm text-muted">Sign in to continue to PerfectDash</p>
                </div>

                <form onSubmit={handleLogin} className="flex flex-col gap-4 my-8 p-3">
                    <InputField
                        label="Email Address"
                        placeholder="Enter Your Email"
                        id="Email"
                        type="email"
                        handleChange={setUserEmail}
                        value={userEmail}
                    />
                    <InputField
                        label="Password"
                        placeholder="Create a Password"
                        id="password"
                        type="password"
                        handleChange={setUserPass}
                        value="123"
                    />
                    <div className="flex justify-between items-center">
                        <div>
                            <input className="size-4 m-2" type="checkbox"  />
                            <span className="text-sm text-muted">  Remember Me </span>
                        </div>
                        <a href="#" className="text-sm text-primary-light">Forgot Password?</a>
                    </div>


                    <button className="inline-flex items-center justify-center gap-2.5 py-2.5 rounded-xl text-md font-medium cursor-pointer transition duration-400 w-full gradiant hover:-translate-y-1">
                        Sign In  →
                    </button>

                </form>

                {/* <div class="divider">
                        <span>or sign up with</span>
                    </div> */}

                <p className="text-sm text-muted py-5 text-center">
                    Don't have an account? <button onClick={() => navigate("/Register")} className="text-primary-light">Create Account</button>
                </p>
            </GlassCard>
        </div>
    )
}