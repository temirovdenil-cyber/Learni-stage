"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        if (result.token) {
          localStorage.setItem("token", result.token);
        }

        window.location.href = "/";
      } else {
        setMessage(result.message || "Email ou mot de passe incorrect.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Impossible de contacter le serveur.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#f7f7fb] px-5 py-14">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
          <div className="text-center">
            <Link
              href="/"
              className="text-2xl font-black text-[#24075c]"
            >
              Market<span className="text-orange-500">Flash</span>
            </Link>

            <h1 className="mt-8 text-3xl font-black text-slate-950">
              Bon retour parmi nous
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Connectez-vous pour accéder à vos annonces, favoris et messages.
            </p>
          </div>

          {message && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Adresse email
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  required
                  placeholder="prenom.nom@email.com"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-4">
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-slate-700"
                >
                  Mot de passe
                </label>

                <Link
                  href="/password-forgot"
                  className="text-sm font-bold text-violet-700 transition hover:text-orange-500"
                >
                  Mot de passe oublié ?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  required
                  placeholder="Votre mot de passe"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-14 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-violet-700"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 accent-violet-700"
              />

              <label
                htmlFor="remember"
                className="text-sm text-slate-600"
              >
                Se souvenir de moi
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-orange-500 px-5 py-4 font-black text-white transition hover:bg-orange-600"
            >
              Se connecter
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Vous n&apos;avez pas encore de compte ?{" "}
            <Link
              href="/register"
              className="font-black text-violet-700 transition hover:text-orange-500"
            >
              S&apos;inscrire
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}