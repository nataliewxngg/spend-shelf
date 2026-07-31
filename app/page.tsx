import Link from "next/link";

export default function Home() {
  const stats = [
    { label: "Receipts this month", value: "128" },
    { label: "Processed successfully", value: "94%" },
    { label: "Total spend", value: "$4,820" },
    { label: "Needs review", value: "11" },
  ];

  const recentReceipts = [
    { merchant: "Whole Foods", amount: "$42.18", status: "Parsed" },
    { merchant: "Uber", amount: "$18.92", status: "Review" },
    { merchant: "Adobe", amount: "$29.99", status: "Parsed" },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fef3c7_0,#fffaf0_28%,#f8fafc_58%,#eef2ff_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-600">
              Spend Shelf
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
              Receipt tracker and analytics shell
            </h1>
          </div>

          <nav className="flex flex-wrap gap-2 text-sm font-medium text-slate-600">
            <Link className="rounded-full bg-slate-950 px-4 py-2 text-white" href="/">
              Dashboard
            </Link>
            <Link className="rounded-full px-4 py-2 transition hover:bg-slate-100" href="/upload">
              Upload
            </Link>
            <Link className="rounded-full px-4 py-2 transition hover:bg-slate-100" href="/receipts">
              Receipts
            </Link>
          </nav>
        </header>

        <main className="grid flex-1 gap-5 py-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-white/70 bg-slate-950 p-5 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.22)]">
            <div className="space-y-3 border-b border-white/10 pb-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Workspace</p>
              <p className="text-xl font-semibold">Personal finance</p>
              <p className="text-sm leading-6 text-slate-400">
                Capture receipts from camera or PDF, process them, and review spending insights.
              </p>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Processing queue</span>
                <span className="font-semibold text-amber-300">07</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Needs review</span>
                <span className="font-semibold text-rose-300">11</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Synced today</span>
                <span className="font-semibold text-emerald-300">24</span>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-medium text-white">Next build step</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Connect the upload form to file storage, then wire processing to OCR/text extraction.
              </p>
            </div>
          </aside>

          <section className="space-y-5" id="dashboard">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
                >
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                    {stat.value}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.9fr)]">
              <article
                id="upload"
                className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-amber-700">Upload pipeline</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-950">Receipts, PDFs, and camera input</h2>
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    MVP
                  </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      title: "Capture",
                      text: "Accept camera images or PDF files from mobile and desktop.",
                    },
                    {
                      title: "Process",
                      text: "Run OCR or document parsing, then extract merchant, total, and date.",
                    },
                    {
                      title: "Review",
                      text: "Let the user confirm or correct any fields before saving analytics data.",
                    },
                  ].map((step, index) => (
                    <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        Step {index + 1}
                      </p>
                      <h3 className="mt-2 font-semibold text-slate-950">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article
                id="receipts"
                className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
              >
                <p className="text-sm font-medium text-emerald-700">Recent receipts</p>
                <div className="mt-4 space-y-3">
                  {recentReceipts.map((receipt) => (
                    <div
                      key={`${receipt.merchant}-${receipt.amount}`}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-slate-950">{receipt.merchant}</p>
                        <p className="text-sm text-slate-500">Status: {receipt.status}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-950">{receipt.amount}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-slate-100">
                  <p className="text-sm font-medium text-slate-300">Analytics preview</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Build charts from verified receipt data: monthly spend, top merchants, and category splits.
                  </p>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
