// withAuth.js
import Spinner from "@/components/spinner/spinner";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const withAuth = (WrappedComponent) => {
  const Wrapper = (props) => {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
      if (status === "loading") return; // Do nothing while loading
      if (!session) router.replace("/sign-in"); // Redirect to login page if not authenticated
    }, [session, status, router]);

    if (status === "loading") return <Spinner />; // Show loading indicator while checking authentication

    return <WrappedComponent {...props} />; // Render protected page if authenticated
  };

  return Wrapper;
};

export default withAuth;
