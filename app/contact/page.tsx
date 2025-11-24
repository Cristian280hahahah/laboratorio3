"use client";
import React, { useState } from "react";
import Layout from "../components/Layout";

type Submission = {
  name: string;
  email: string;
  message: string;
  date: string;
};

export default function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<Submission | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: Submission = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toISOString(),
    };

    // Guardar en localStorage para que también pueda mostrarse en la página principal
    try {
      localStorage.setItem("contactSubmission", JSON.stringify(submission));
    } catch (err) {
      console.warn("No se pudo guardar en localStorage", err);
    }

    setSubmitted(submission);

    // Limpiar formulario (opcional)
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-accent-pink">Contacto</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-6 rounded-lg shadow border border-gray-200">
        <div>
          <label className="block mb-1 text-sm font-medium text-black">Nombre</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 rounded bg-white text-black border"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-black">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 rounded bg-white text-black border"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-black">Mensaje</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            className="w-full px-3 py-2 rounded bg-white text-black border"
          />
        </div>

        <div>
          <button
            type="submit"
            className="bg-accent-purple text-white px-5 py-2 rounded-full font-semibold hover:opacity-90"
          >
            Enviar
          </button>
        </div>
      </form>

      {submitted && (
        <div className="mt-6 p-4 bg-gray-50 rounded border border-gray-200 text-black">
          <h2 className="text-xl font-bold mb-2 text-accent-pink">Datos enviados</h2>
          <p>
            <strong>Nombre:</strong> {submitted.name}
          </p>
          <p>
            <strong>Email:</strong> {submitted.email}
          </p>
          <p>
            <strong>Mensaje:</strong> {submitted.message}
          </p>
          <p className="text-sm text-text-gray mt-2">Enviado: {new Date(submitted.date).toLocaleString()}</p>
        </div>

      )}

      </div>
      
    </Layout>
  );
}