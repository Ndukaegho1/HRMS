import { FormEvent, useState } from "react";
import { authService } from "../../services/authService";

export function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await authService.resetPassword({ email, token, newPassword });
      setMessage("Password reset successful. You can now log in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold text-slate-900">Reset Password</h1>
      <form className="space-y-4" onSubmit={onSubmit}>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
          type="text"
          placeholder="Reset token"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          required
        />
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand"
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          required
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-brand px-4 py-2 text-white"
        >
          {submitting ? "Resetting..." : "Reset Password"}
        </button>
      </form>
      {message ? <p className="mt-4 text-sm text-green-700">{message}</p> : null}
    </div>
  );
}

