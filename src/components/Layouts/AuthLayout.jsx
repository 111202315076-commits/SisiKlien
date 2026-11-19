import React from "react";
import Logo from "../Elements/Logo";

function AuthLayout(props) {
  const { children } = props;

  return (
    <>
      <main className="min-h-screen bg-special-mainBg flex justify-center items-center">
        {/* container start */}
        <div className="w-full max-w-sm">
          <Logo />
          <h1 className="text-xl font-bold text-center mt-6 mb-6 text-defaultBlack">
            Create an account
          </h1>
          {children}
          {/* form */}
          <div className="mt-4 flex justify-center">
            <p className="text-sm text-gray-03">
              Already have an account?{" "}
              <a href="#" className="text-primary font-bold">
                Sign in here
              </a>
            </p>
          </div>
        </div>
        {/* container end */}
      </main>
    </>
  );
}

export default AuthLayout;