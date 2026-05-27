export default function SocialProof() {
  const avatars = [
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/women/68.jpg",
  ];

  return (
    <div className="inline-flex items-center gap-3.5 bg-white border border-gray-200 rounded-full py-2.5 px-5 pl-2.5 self-start">
      <div className="flex items-center">
        {avatars.map((src, i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-full border-[2.5px] border-white overflow-hidden shadow-sm"
            style={{ marginLeft: i !== 0 ? "-12px" : "0", zIndex: 3 - i }}
          >
            <img
              src={src}
              alt="Professional"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-row items-center gap-0.5">
        <span className="text-[15px] font-medium text-gray-900 leading-tight">
          10,000+ professionals
        </span>
        <span className="text-sm text-gray-500 leading-tight">
          hired this month
        </span>
      </div>
    </div>
  );
}
