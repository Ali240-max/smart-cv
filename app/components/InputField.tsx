export default function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  const base =
    "border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:border-smartcv-primary focus:ring-2 focus:ring-smartcv-primary/20 transition-all duration-200 bg-white w-full";

  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs text-gray-700 font-medium px-1">{label}</label>
      {multiline ? (
        <>
          <textarea
            rows={3}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${base} resize-none  whitespace-pre-wrap`}
            onKeyDown={(e) => {
              e.stopPropagation(); // stop Enter from reaching the container's onKeyDown
            }}
          />
          <span className="text-[11px] text-gray-400 px-1">
            Press Enter for a new bullet point
          </span>
        </>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            // prevent Enter from bubbling and causing any reload
            if (e.key === "Enter") e.preventDefault();
          }}
          className={base}
        />
      )}
    </div>
  );
}
