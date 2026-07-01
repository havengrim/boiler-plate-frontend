"use client"

import * as React from "react"
import { Upload, Trash2, FileText } from "lucide-react"
import { Button } from "./ui/button"

type DropZoneProps = {
  onFiles?: (files: File[]) => void
  multiple?: boolean
  accept?: string
  maxSize?: number // bytes
}

export default function DropZone({
  onFiles,
  multiple = true,
  accept = ".pdf,application/pdf",
  maxSize = 10 * 1024 * 1024,
}: DropZoneProps) {
  type UploadFile = { id: string; file: File; preview?: string }

  const [dragging, setDragging] = React.useState(false)
  const [files, setFiles] = React.useState<UploadFile[]>([])
  const [error, setError] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  React.useEffect(() => {
    return () => {
      // cleanup object URLs
      files.forEach((f) => f.preview && URL.revokeObjectURL(f.preview))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleFiles(list: FileList | null) {
    if (!list) return
    const arr = Array.from(list)
    const valid: UploadFile[] = []
    for (const f of arr) {
      if (f.size > maxSize) {
        setError(`${f.name} is larger than ${Math.round(maxSize / 1024 / 1024)}MB`)
        continue
      }
      if (accept && !isAccepted(f, accept)) {
        setError(`${f.name} is not an accepted file type`)
        continue
      }
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      const preview = f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined
      valid.push({ id, file: f, preview })
    }

    if (valid.length === 0) return
    const next = multiple ? [...files, ...valid] : [valid[0]]
    setFiles(next)
    setError(null)
    onFiles?.(next.map((x) => x.file))
  }

  function isAccepted(file: File, acceptStr: string) {
    const accepts = acceptStr.split(",").map((s) => s.trim())
    for (const a of accepts) {
      if (a.startsWith(".")) {
        if (file.name.toLowerCase().endsWith(a.toLowerCase())) return true
      } else if (a.endsWith("/*")) {
        const base = a.replace("/*", "")
        if (file.type.startsWith(base)) return true
      } else {
        if (file.type === a) return true
      }
    }
    return false
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setDragging(true)
  }

  function handleDragLeave() {
    setDragging(false)
  }

  function openFilePicker() {
    inputRef.current?.click()
  }

  function removeFile(id: string) {
    setFiles((prev) => {
      const found = prev.find((p) => p.id === id)
      if (found?.preview) URL.revokeObjectURL(found.preview)
      const next = prev.filter((p) => p.id !== id)
      onFiles?.(next.map((x) => x.file))
      return next
    })
  }

  return (
        <div>
        <input
            ref={inputRef}
            type="file"
            multiple={multiple}
            accept={accept}
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
        />

        <div
            role="button"
            tabIndex={0}
            onClick={openFilePicker}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openFilePicker()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`w-full rounded-lg border-2 border-dashed p-6 text-center transition-colors hover:cursor-pointer ${
            dragging ? "border-gray-300 bg-gray-50" : "border-gray-200 bg-white"
            } text-gray-900`}
        >
            <div className="mx-auto max-w-2xl">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-gray-50 mx-auto mb-3 border border-gray-200">
                <Upload className="w-5 h-5 text-gray-700" />
            </div>
            <h4 className="text-lg font-medium text-gray-900">Upload files</h4>
            <p className="text-sm text-gray-600">Click here or drag and drop to upload</p>
            <p className="text-sm text-gray-500">Accepts PDF files up to {Math.round(maxSize / 1024 / 1024)} MB</p>
            </div>
        </div>

        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

        {files.length > 0 && (
            <div className="mt-4 space-y-3">
            {files.map((f) => (
                <div key={f.id} className="bg-white border border-gray-200 p-3 rounded">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-gray-50 rounded text-sm text-gray-600">
                        <FileText className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{f.file.name}</div>
                        <div className="text-xs text-gray-500">{(f.file.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                    </div>
                    <Button onClick={() => removeFile(f.id)} className="text-gray-400 hover:text-gray-700">
                    <Trash2 className="w-10 h-10 text-red-800 bg-gray-100  rounded-md" />
                    </Button>
                </div>
                </div>
            ))}
            </div>
        )}
        </div>
  )
}
