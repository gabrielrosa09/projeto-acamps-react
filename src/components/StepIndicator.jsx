export default function StepIndicator({ currentStep }) {
  const dots = [1, 2, 3];

  function dotClass(s) {
    if (s < currentStep)
      return "w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-sm font-bold text-black transition-all";
    if (s === currentStep)
      return "w-8 h-8 rounded-full bg-[#4bc5b6] flex items-center justify-center text-sm font-bold text-black transition-all";
    return "w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-sm font-bold transition-all";
  }

  function lineClass(s) {
    return s < currentStep ? "h-1 w-16 bg-green-500 rounded" : "h-1 w-16 bg-gray-700 rounded";
  }

  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {dots.map((s) => (
        <div key={s} className="flex items-center gap-2">
          <div className={dotClass(s)}>
            {s < currentStep ? "✓" : s}
          </div>
          {s < 3 && <div className={lineClass(s)} />}
        </div>
      ))}
    </div>
  );
}
