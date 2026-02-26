import React from "react";

export interface EmptyEntriesStateProps {
  onAdd: () => void;
}

const EmptyEntriesState: React.FC<EmptyEntriesStateProps> = ({ onAdd }) => (
  <div className="flex flex-col items-center justify-center py-16 px-8 text-center gap-4">
    <p className="text-sm text-gray-400">
      No time entries yet for this week.
    </p>
    <button
      onClick={onAdd}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 border border-blue-300 rounded-md bg-white hover:bg-blue-50 transition-colors cursor-pointer"
      style={{ fontFamily: "inherit" }}
    >
      + Add your first entry
    </button>
  </div>
);

export default EmptyEntriesState;
