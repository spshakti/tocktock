import React from "react";

const LoginBrandingPanel: React.FC = () => (
  <div className="hidden md:flex flex-1 items-center justify-center p-16 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600">
    <div className="max-w-md">
      <h1 className="text-7xl font-bold text-white tracking-tight mb-5">
        ticktock
      </h1>
      <p className="text-white/85 text-lg leading-relaxed">
        Track your time, manage your projects, and stay on top of every
        deadline — all in one place.
      </p>
    </div>
  </div>
);

export default LoginBrandingPanel;
