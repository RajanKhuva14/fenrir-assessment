"use client";

import { ScanDetailData } from "../../../types";

interface MetadataRowProps {
  data: ScanDetailData;
}

export default function MetadataRow({ data }: MetadataRowProps) {
  const items = [
    { label: "Scan Type", value: data.scanType },
    { label: "Targets", value: data.targets },
    { label: "Started At", value: data.startedAt },
    { label: "Credentials", value: data.credentials },
    { label: "Files", value: data.files },
    {
      label: "Checklists",
      value: data.checklists,
      highlight: true,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col">
          <span className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">
            {item.label}
          </span>
          <span
            className={`text-sm font-semibold ${
              item.highlight
                ? "text-teal-500"
                : "text-gray-900 dark:text-white"
            }`}
          >
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}