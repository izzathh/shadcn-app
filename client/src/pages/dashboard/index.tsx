import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
    const [loggingOut, setLoggingOut] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            const res = await authClient.signOut();
            if (res.data?.success) window.location.replace("/signin");
        } catch (error) {
            console.error("Failed to sign out:", error);
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <div className="flex min-h-svh w-full items-center justify-center flex-col gap-2 p-6 md:p-10">
            <span>Welcome to the Dashboard!</span>
            <Button onClick={handleLogout} disabled={loggingOut}>
                {loggingOut ? "logging out..." : "Logout"}
            </Button>
            <Button onClick={() => navigate('/testing', { replace: true })}>
                Testing Page
            </Button>
        </div>
    )
}