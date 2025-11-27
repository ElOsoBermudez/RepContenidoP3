"use client";

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

import FileList from "@/components/FileList"
import FileUpload from "@/components/kokonutui/file-upload"

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>

        {/* HEADER */}
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        {/* TÍTULO */}
        <div className="px-4 mt-4">
          <h1 className="text-2xl font-semibold">Gestor de archivos</h1>
        </div>

        {/* ⭐ SECCIÓN DE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
          <Card>
            <CardHeader>
              <CardTitle>Total archivos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">128</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Espacio usado</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">2.4GB</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Última subida</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Hace 3 horas</p>
            </CardContent>
          </Card>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex flex-1 flex-col gap-6 p-4 pt-2">

          {/* Lista de archivos */}
          <FileList />

          {/* Subida de archivos */}
          <div className="mt-6">
            <FileUpload
              acceptedFileTypes={["image/*", "application/pdf"]}
              maxFileSize={5 * 1024 * 1024}
              uploadDelay={1500}
              onUploadSuccess={(file) => {
                console.log("Archivo subido:", file)
              }}
              onUploadError={(err) => {
                console.error("Error al subir:", err)
              }}
            />
          </div>

        </div>
      </SidebarInset>

    </SidebarProvider>
  )
}
