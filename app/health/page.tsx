async function getHealthData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json() as Promise<{ title: string; completed: boolean }>;
}

export default async function HealthPage() {
  try {
    const data = await getHealthData();

    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Health</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Service health</h1>
        <p className="mt-4 text-base text-slate-600">The latest health payload is fetched on the server and rendered below.</p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-medium text-slate-500">Fetched item</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{data.title}</p>
          <p className="mt-2 text-sm text-slate-600">Completed: {data.completed ? "Yes" : "No"}</p>
        </div>
      </section>
    );
  } catch (error) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Health</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Service health</h1>
        <p className="mt-4 text-base text-slate-600">We could not load the latest health data right now.</p>
        <p className="mt-2 text-sm text-red-600">{error instanceof Error ? error.message : "Unknown error"}</p>
      </section>
    );
  }
}
