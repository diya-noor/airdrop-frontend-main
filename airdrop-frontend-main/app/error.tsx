"use client"; // Error boundaries must be Client Components

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logout } from "@/actions/actions";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  useEffect(() => {
    async function Logout() {
      await logout();
    }
    if (error.message === "Unauthorized") {
      Logout();
    }
  }, [error]);

  return (
    <div className="text-white flex flex-col gap-6 items-center justify-center h-screen">
      <h2 className="text-4xl font-bold">Something went wrong</h2>
      <p className="text-xl font-light">
        {error.message}
        {error.digest && ` - ${error.digest}`}
      </p>
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button
          onClick={
            // Attempt to recover by trying to re-render the segment
            () => router.push("/")
          }
        >
          Go to Home
        </Button>
      </div>
    </div>
  );
}
