"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const PuckDynamic = dynamic(() => import("puck"), { ssr: false });

interface PuckEditorProps {
  config: any;
  initialData?: any;
  onSave?: (data: any) => void;
}

export default function PuckEditor({
  config,
  initialData = {},
  onSave,
}: PuckEditorProps) {
  return (
    <Suspense fallback={<div className="p-6">Loading editor...</div>}>
      <PuckDynamic
        config={config}
        data={initialData}
        onPublish={(data) => {
          onSave?.(data);
          console.log("Published:", data);
        }}
      />
    </Suspense>
  );
}
