
export default function GitHubSkeleton() {
    return (
        <section
            id="github"
            aria-busy="true"
            aria-label="Loading GitHub activity"
            className="section-padding border-t border-white/5"
        >

            <div className="container-custom motion-safe:animate-pulse">

                <div className="mb-5 h-3 w-36 rounded bg-white/10" />

                <div className="mb-6 h-12 w-3/4 max-w-xl rounded-xl bg-white/10" />

                <div className="mb-10 h-4 w-2/3 rounded bg-white/5" />

                <div className="grid gap-5 lg:grid-cols-2">

                    <div className="h-80 rounded-[24px] border border-white/5 bg-surface/70" />

                    <div className="grid grid-cols-2 gap-4">

                        {Array.from(
                            { length: 4 },
                            (_, index) => (
                                <div
                                    key={index}
                                    className="min-h-36 rounded-[24px] border border-white/5 bg-surface/70"
                                />
                            )
                        )}

                    </div>

                </div>

                <div className="mt-5 h-64 rounded-[24px] border border-white/5 bg-surface/70" />

                <div className="mt-5 grid gap-5 lg:grid-cols-2">

                    <div className="h-80 rounded-[24px] bg-surface/70" />

                    <div className="h-80 rounded-[24px] bg-surface/70" />

                </div>

                <span className="sr-only">
                    Loading GitHub activity statistics.
                </span>

            </div>

        </section>
    );
}
