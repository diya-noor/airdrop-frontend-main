"use client";

import { Button } from "./button";
// import { useMyAccountStore } from "@/stores/my-account";
import { useEffect, useState } from "react";
import { SessionData } from "@/lib/session";
import { getSession } from "@/actions/actions";
import { getXAuthURL } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Link from "next/link";

interface EarningHeaderButtonsProps {
  toggleMenu: () => void;
}

export default function EarningHeaderButtons({
  toggleMenu,
}: EarningHeaderButtonsProps) {
  const [session, setSession] = useState<SessionData | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true);
      const s = await getSession(true);
      setSession(s);
      setIsLoading(false);
    };

    fetchSession();
  }, []);

  // const { setIsOpen } = useMyAccountStore();

  const onConnectX = async () => {
    const res = await getXAuthURL();

    if (res.error) {
      toast.error("Something went wrong");
      return;
    }

    const url = res.data.authorizationURL;
    router.push(url);
  };

  return (
    <div className="flex items-center justify-center gap-6">
      {!session?.isLoggedIn ? (
        <Button
          onClick={onConnectX}
          className="text-white truncate bg-black hover:bg-white/20 min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
          variant={"outline"}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-full h-full flex justify-center items-center">
                <Loader2 className="size-6 text-[#9747ff] animate-spin" />
              </div>
            </div>
          ) : (
            "Connect with X"
          )}
        </Button>
      ) : (
        <Link href={"/profile"} prefetch>
          <Button
            className="text-white truncate bg-black hover:bg-white/20 min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
            onClick={toggleMenu}
          >
            My Account
          </Button>
        </Link>
      )}
    </div>
  );
}
