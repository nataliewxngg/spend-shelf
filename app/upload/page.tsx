"use client";

import Link from "next/link";
import { useState } from "react";
import { createWorker } from 'tesseract.js';

export default function UploadPage() {
  const [scanStatus, setScanStatus] = useState("Waiting for an image");
  const [scanText, setScanText] = useState("");

  async function scanReceipt(file: File) {
    setScanStatus("Scanning receipt...");
    setScanText("");

    const imageUrl = URL.createObjectURL(file);
    const worker = await createWorker("eng");

    try {
      const result = await worker.recognize(imageUrl);
      const text = result.data.text.trim();
      console.log(text);
      setScanText(text);
      setScanStatus(text ? "Scan complete" : "No text found");
    } catch {
      setScanStatus("Scan failed");
    } finally {
      URL.revokeObjectURL(imageUrl);
      await worker.terminate();
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    void scanReceipt(file);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fef3c7_0,#fffaf0_28%,#f8fafc_58%,#eef2ff_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-600">Spend Shelf</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Upload receipts</h1>
          </div>
          <Link className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white" href="/">
            Back to dashboard
          </Link>
        </header>

        <main className="grid flex-1 gap-5 py-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
            <p className="text-sm font-medium text-amber-700">File intake</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">Add a receipt from camera, image, or PDF</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              This page is the first step in the pipeline. For now, it is just a simple shell where you will later connect file upload, OCR, and receipt processing.
            </p>

            <p className="mt-4 text-sm font-medium text-slate-700">Status: {scanStatus}</p>

            {scanText ? (
              <pre className="mt-4 overflow-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                {scanText}
              </pre>
            ) : null}

            <div className="mt-6 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-medium text-slate-700">Drop a file here</p>
              <p className="mt-2 text-sm text-slate-500">Supports JPG, PNG, HEIC, and PDF</p>
              <label className="mt-5 inline-flex cursor-pointer items-center rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
                Choose file
                <input className="sr-only" type="file" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-white/70 bg-slate-950 p-5 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.22)]">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Next step</p>
              <p className="mt-2 text-lg font-semibold">Wire this to storage and OCR</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Later this page will upload the file, send it to a processor, and save the extracted data.
              </p>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
              <p className="text-sm font-medium text-slate-900">Accepted inputs</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Camera photo from mobile</li>
                <li>• Scanned receipt image</li>
                <li>• PDF receipt or statement</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
