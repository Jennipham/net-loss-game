
"use client";

import { useState, type FormEvent } from "react";
import "./PasswordGate.css";

interface PasswordGateProps {
  onUnlock: () => void | Promise<void>;
}

export default function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/for-anas/unlock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Incorrect password. Try again.");
        return;
      }

      await onUnlock();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="password-gate">
      <div className="password-gate__background" />

      <div className="password-gate__content">

        <div className="password-gate__eyebrow">
          <span />
          RESTRICTED ACCESS
          <span />
        </div>

        <div className="password-gate__icon">
          🔐
        </div>

        <div className="password-gate__heading">
          <h1>
            A MESSAGE
            <span>FOR ANAS</span>
          </h1>

          <p>
          Enter the secret password to unlock your message:
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="anas-password">
            ENTER PASSWORD
          </label>

          <input
            id="anas-password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Enter your password..."
            autoComplete="current-password"
            required
            aria-invalid={!!error}
            aria-describedby={error ? "password-error" : undefined}
            disabled={loading}
          />

          {error && (
            <p
              id="password-error"
              className="password-gate__error"
              role="alert"
            >
              <span>!</span>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading || !password.trim()}>
            {loading ? (
              <>
                <span className="password-gate__spinner" />
                CHECKING ACCESS...
              </>
            ) : (
              <>
                UNLOCK MESSAGE
                <span>→</span>
              </>
            )}
          </button>

        </form>

        <div className="password-gate__footer">
          <span>♥</span>
          MADE FOR ANAS
          <span>♥</span>
        </div>

      </div>
    </section>
  );
}
