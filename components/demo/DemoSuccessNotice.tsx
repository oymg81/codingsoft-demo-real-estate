interface DemoSuccessNoticeProps {
  heading: string;
  summary: string;
  explanation: string;
  commercialCtaUrl: string;
  commercialCtaLabel: string;
  onReset: () => void;
  resetLabel?: string;
}

export default function DemoSuccessNotice({
  heading,
  summary,
  explanation,
  commercialCtaUrl,
  commercialCtaLabel,
  onReset,
  resetLabel = "Try Another Demo Submission",
}: DemoSuccessNoticeProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="demo-submission-confirmation"
      className="bg-[#FAF8F4] border border-[#876324] p-6 sm:p-8 space-y-4"
    >
      <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B]">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-6 h-6 bg-[#1F1C1A] text-[#E3C78B] text-xs"
        >
          ✓
        </span>
        Simulated Demo Submission
      </div>

      <h3 className="font-serif text-2xl sm:text-3xl text-[#1F1C1A]">
        {heading}
      </h3>

      <p className="text-sm text-[#3D3732] leading-relaxed">{summary}</p>

      <div className="bg-white border border-[#DDD5C7] p-4 text-xs text-[#544C45] leading-relaxed space-y-1.5">
        <p className="font-semibold text-[#1F1C1A]">
          Privacy &amp; Demo Mode Notice
        </p>
        <p>{explanation}</p>
        <p>
          No personal information was transmitted to any server, stored in any
          database, or sent via email or SMS.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReset}
          className="min-h-[44px] bg-[#1F1C1A] hover:bg-[#352F2B] text-[#FAF8F4] text-xs font-semibold tracking-[0.18em] uppercase px-5 py-3 transition-colors duration-200 cursor-pointer"
        >
          {resetLabel}
        </button>

        <a
          href={commercialCtaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center border border-[#876324] text-[#6D4E1B] hover:bg-[#876324] hover:text-white text-xs font-semibold tracking-[0.18em] uppercase px-5 py-3 transition-colors duration-200"
        >
          {commercialCtaLabel}
        </a>
      </div>
    </div>
  );
}
