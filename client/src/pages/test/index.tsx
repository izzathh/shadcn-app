import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export default function Test() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-svh w-full items-center justify-center flex-col gap-2 p-6 md:p-10">
            <span>This is testing page!</span>
            <Button onClick={() => navigate('/dashboard', { replace: true })}>
                Dashboard
            </Button>
        </div>
    )
}