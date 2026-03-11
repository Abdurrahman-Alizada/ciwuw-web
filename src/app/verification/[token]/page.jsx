"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { connect } from "react-redux";
import { loginActions } from "@/lib/redux/actions";
import { useEffect } from "react";
import { getItemFromLocalStorage } from "@/lib/utils";
import { toast } from "@/components/ui/use-toast";

const VerificationPage = ({ emailVerification }) => {
  const { token } = useParams();
  const router = useRouter();

  useEffect(() => {
    emailVerification(
      {
        userId: getItemFromLocalStorage("userId"),
        token: token,
      },
      () => {
        toast({
          duration: 100,
          description: "Verfication Completed Successfully!",
          className: "bg-green-600 text-white font-bold border border-green-600",
        });
        router.push("/sign-in");
      }
    );
  }, []);

  return <div>VerificationPage</div>;
};

const mapStateToProps = (state) => ({});
const mapDispatchToProps = (dispatch) => ({
  emailVerification: (data, fuctExecuteOnsuccess) =>
    dispatch(loginActions.emailVerification(data, fuctExecuteOnsuccess)),
});

export default connect(mapStateToProps, mapDispatchToProps)(VerificationPage);
