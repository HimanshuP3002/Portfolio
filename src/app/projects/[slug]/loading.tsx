
export default function Loading() {
    return (
        <main
            id="main-content"
            aria-busy="true"
            aria-label="Loading project"
            className="container-custom min-h-screen pb-20 pt-40"
        >
            <div className="space-y-8 motion-safe:animate-pulse">

                <div className="h-5 w-32 rounded-lg bg-white/10" />

                <div className="h-5 w-48 rounded-lg bg-white/10" />

                <div className="h-16 w-full max-w-3xl rounded-xl bg-white/10" />

                <div className="h-6 w-3/4 max-w-xl rounded-lg bg-white/5" />

                <div className="flex gap-3">

                    <div className="h-12 w-40 rounded-xl bg-white/10" />

                    <div className="h-12 w-32 rounded-xl bg-white/5" />

                </div>

                <div className="aspect-[16/9] rounded-3xl border border-white/5 bg-surface" />

                <div className="grid gap-4 sm:grid-cols-3">

                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="h-28 rounded-2xl bg-white/5"
                        />
                    ))}

                </div>
            </div>
        </main>
    );
}
