function TestTypeTabs({ value, onChange }) {
  const tabs = [
    "chapterwise",
    "pyq",
    "mocktest",
  ];

  return (
    <div className="flex gap-3 mb-8">
      {tabs.map(tab => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`px-5 py-2 rounded-lg font-medium capitalize ${
            value === tab
              ? "bg-blue-600 text-white"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {tab === "chapterwise"
            ? "Chapter Wise"
            : tab === "pyq"
            ? "PYQ"
            : "Mock Test"}
        </button>
      ))}
    </div>
  );
}

export default TestTypeTabs;