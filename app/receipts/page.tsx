import Link from "next/link";

const receipts = [
  { merchant: "Whole Foods", amount: "$42.18", status: "Parsed", date: "Jul 29" },
  { merchant: "Uber", amount: "$18.92", status: "Needs review", date: "Jul 28" },
  { merchant: "Adobe", amount: "$29.99", status: "Parsed", date: "Jul 27" },
  { merchant: "Target", amount: "$76.40", status: "Parsed", date: "Jul 26" },
];

export default function ReceiptsPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fef3c7_0,#fffaf0_28%,#f8fafc_58%,#eef2ff_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-[0_10px_40px_rgba(15,23,42,0.08)] backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600">Spend Shelf</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Receipts</h1>
          </div>
          <Link className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white" href="/">
            Back to dashboard
          </Link>
        </header>

        <main className="grid flex-1 gap-5 py-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)]">
          <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-emerald-700">Receipt list</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">Simple receipt history for now</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                {receipts.length} items
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {receipts.map((receipt) => (
                <div
                  key={`${receipt.merchant}-${receipt.amount}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-slate-950">{receipt.merchant}</p>
                    <p className="text-sm text-slate-500">{receipt.date} · {receipt.status}</p>
                  </div>
                  <p className="text-sm font-semibold text-slate-950">{receipt.amount}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-white/70 bg-slate-950 p-5 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.22)]">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Coming next</p>
              <p className="mt-2 text-lg font-semibold">Search, filters, and status updates</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Later this page can support filtering by merchant, date, category, and review state.
              </p>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
              <p className="text-sm font-medium text-slate-900">Use this page for</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Browsing uploaded receipts</li>
                <li>• Reviewing extracted values</li>
                <li>• Marking items as confirmed later</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
