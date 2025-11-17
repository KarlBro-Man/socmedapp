"use client";

import React from "react";

interface Props {
  session: any; // you can type this properly with your NextAuth Session type
  children: React.ReactNode;
}

const SessionProviderWrapper: React.FC<Props> = ({ session, children }) => {
  // Now children can access session via context or props if they expect it
  return <>{children}</>;
};

export default SessionProviderWrapper;
