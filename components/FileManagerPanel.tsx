"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";

// 🔥 Importa el componente de KokonutUI
import  FileUpload  from "@/components/kokonutui/file-upload";

export default function FileManagerPanel() {
  const rows = [
    { folder: "Documents", name: "companies_demo_export.xlsx", created: "2021-11-04 11:54", size: "1.2MB" },
    { folder: "Download Center", name: "demo_image.jpg", created: "2021-11-03 22:00", size: "5.7MB" },
    { folder: "Report", name: "sample_demo_export.xlsx", created: "2021-11-02 11:09", size: "900KB" },
    { folder: "Other", name: "visit_demo_export.xlsx", created: "2021-10-31 17:24", size: "2.1MB" },
  ];

  return (
    <div className="w-full">
      <Card className="w-full">

        {/* HEADER */}
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">File Manager</CardTitle>

            <div className="flex items-center gap-2">
              <Input
                placeholder="Buscar archivo..."
                className="w-64"
              />
              <Button variant="ghost" className="h-9 px-3">
                <UploadCloud className="w-4 h-4 mr-2" />
                Subir
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* BODY */}
        <CardContent>

          {/* LISTA DE ARCHIVOS */}
          <ul>
            {rows.map((r, i) => (
              <li
                key={i}
                className="flex items-center justify-between p-3 border-b last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    📁
                  </div>

                  <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {r.folder} • {r.created}
                    </div>
                  </div>
                </div>

                <div className="text-sm">{r.size}</div>
              </li>
            ))}
          </ul>

          {/* 🔥 SUBIDA DE ARCHIVOS DEBAJO DE LA LISTA */}
          <div className="mt-6">
            <FileUpload />
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
