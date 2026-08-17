"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: name,
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        window.location.href = "/login";
      } else {
        setMessage(result.message || "Impossible de créer votre compte.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Impossible de contacter le serveur.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#f7f7fb] px-5 py-14">
      <div className="mx-auto max-w-lg">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
          <div className="text-center">
            <Link
              href="/"
              className="text-2xl font-black text-[#24075c]"
            >
              Market<span className="text-orange-500">Flash</span>
            </Link>

            <h1 className="mt-8 text-3xl font-black text-slate-950">
              Créer votre compte
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Rejoignez MarketFlash pour acheter, vendre et louer simplement.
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
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Nom complet
              </label>

              <div className="relative">
                <UserRound
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="name"
                  type="text"
                  value={name}
                  required
                  placeholder="Votre nom"
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>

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
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Mot de passe
              </label>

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
                  placeholder="Créez votre mot de passe"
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

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Confirmer le mot de passe
              </label>

              <div className="relative">
                <LockKeyhole
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  required
                  placeholder="Confirmez votre mot de passe"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-14 pr-14 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-violet-700"
                >
                  {showConfirm ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-orange-500 px-5 py-4 font-black text-white transition hover:bg-orange-600"
            >
              Créer mon compte
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Vous avez déjà un compte ?{" "}
            <Link
              href="/login"
              className="font-black text-violet-700 transition hover:text-orange-500"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}