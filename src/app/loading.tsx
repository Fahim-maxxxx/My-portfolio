export default function Loading() {
  return (
    <main
      className="grid min-h-[100svh] place-items-center px-6"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5">
        <div
          aria-hidden="true"
          className="raised h-[120px] w-[92px] animate-pulse"
          style={{ borderRadius: "999px 999px 20px 20px" }}
        />
        <p className="text-[15px] text-[var(--mu)]">Loading</p>
      </div>
    </main>
  );
}
