"use client";

import { useState } from "react";
import PasswordGate from "@/components/PrivatePage/PasswordGate";
import PrivatePage from "@/components/PrivatePage/PrivatePage";

export default function ForAnasPage() {
  const [message, setMessage] = useState<string | null>(null);

  const handleUnlock = async () => {
    const response = await fetch("/api/for-anas/message");

    if (!response.ok) {
      throw new Error("Unable to retrieve private message");
    }

    const data = await response.json();
    setMessage(data.message);
  };

  return (
    <main>
      {message ? (
        <PrivatePage message={message} />
      ) : (
        <PasswordGate onUnlock={handleUnlock} />
      )}
    </main>
  );
}