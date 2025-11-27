"use client";

import { Folder, FileDown, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FileItem {
  id: number;
  category: string;
  filename: string;
  date: string;
}

const data: FileItem[] = [
  { id: 1, category: "Documents", filename: "companies_demo_export.xlsx", date: "2021-11-04 11:54" },
  { id: 2, category: "Download Center", filename: "demo_image.jpg", date: "2021-11-03 22:00" },
  { id: 3, category: "Report", filename: "sample_demo_export.xlsx", date: "2021-11-02 11:09" },
  { id: 4, category: "Other", filename: "visit_demo_export.xlsx", date: "2021-10-31 17:24" },
];

export default function FileList() {
  return (
    <div className="w-full space-y-2">
      {data.map((file) => (
        <div
          key={file.id}
          className={cn(
            "flex items-center justify-between p-4 rounded-lg",
            file.id === 1 ? "bg-slate-900 text-white" : "bg-white border"
          )}
        >
          {/* Left content */}
          <div className="flex items-center gap-3">
            <Folder className="w-6 h-6 text-blue-500" />
            <div className="flex flex-col">
              <span className="font-medium">{file.category}</span>
              <span className="text-sm opacity-70">{file.filename}</span>
            </div>
          </div>

          {/* Center */}
          <div className="hidden md:block opacity-80">
            {file.date}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Button size="sm">Download</Button>

            <Button variant="ghost" size="icon">
              <Pencil className="w-5 h-5" />
            </Button>

            <Button variant="destructive" size="icon">
              <Trash2 className="w-5 h-5" />
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
