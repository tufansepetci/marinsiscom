"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  ImagePlus,
  RemoveFormatting,
  Code,
  Loader2,
} from "lucide-react";

export function RichTextEditor({
  value,
  onChange,
  label,
  minHeight = 200,
}: {
  value: string;
  onChange: (html: string) => void;
  label?: string;
  minHeight?: number;
}) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [sourceMode, setSourceMode] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!sourceMode && editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value, sourceMode]);

  const exec = (cmd: string, arg?: string) => {
    if (sourceMode) return;
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const insertLink = () => {
    const url = window.prompt("Bağlantı URL'si (https://...):");
    if (url) exec("createLink", url);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "editor");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        exec("insertImage", data.url);
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const plainLength = (value || "").replace(/<[^>]*>/g, "").length;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label className="block text-xs font-bold text-slate-700">{label}</label>
      ) : null}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2.5 py-2">
          <button
            type="button"
            onClick={() => exec("formatBlock", "<h2>")}
            className="rounded-lg px-2 py-1 text-[11px] font-extrabold text-slate-700 hover:bg-slate-200"
            title="Başlık H2"
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "<h3>")}
            className="rounded-lg px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200"
            title="Başlık H3"
          >
            H3
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "<p>")}
            className="rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200"
            title="Paragraf"
          >
            P
          </button>
          <span className="mx-1 h-4 w-px bg-slate-300" />
          <button type="button" onClick={() => exec("bold")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Kalın">
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("italic")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="İtalik">
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("underline")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Altı Çizili">
            <Underline className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("strikeThrough")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Üstü Çizili">
            <Strikethrough className="h-3.5 w-3.5" />
          </button>
          <span className="mx-1 h-4 w-px bg-slate-300" />
          <button type="button" onClick={() => exec("insertUnorderedList")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Madde İşaretli Liste">
            <List className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("insertOrderedList")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Numaralı Liste">
            <ListOrdered className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("formatBlock", "<blockquote>")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Alıntı">
            <Quote className="h-3.5 w-3.5" />
          </button>
          <span className="mx-1 h-4 w-px bg-slate-300" />
          <button type="button" onClick={() => exec("justifyLeft")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Sola Hizala">
            <AlignLeft className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("justifyCenter")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Ortala">
            <AlignCenter className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec("justifyRight")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Sağa Hizala">
            <AlignRight className="h-3.5 w-3.5" />
          </button>
          <span className="mx-1 h-4 w-px bg-slate-300" />
          <button type="button" onClick={insertLink} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Bağlantı Ekle">
            <LinkIcon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200"
            title="Görsel Yükle"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ImagePlus className="h-3.5 w-3.5" />
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <button type="button" onClick={() => exec("removeFormat")} className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-200" title="Biçimi Temizle">
            <RemoveFormatting className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setSourceMode((s) => !s)}
            className={`ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
              sourceMode
                ? "bg-[var(--brand-dark)] text-white"
                : "bg-slate-200/80 text-slate-700 hover:bg-slate-300"
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            {sourceMode ? "Görsel Mod" : "HTML"}
          </button>
        </div>

        {/* Editor Area */}
        {sourceMode ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ minHeight }}
            className="w-full p-4 font-mono text-xs text-slate-800 outline-none"
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onChange(e.currentTarget.innerHTML)}
            style={{ minHeight }}
            className="rich-content p-4 text-sm outline-none"
          />
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-3.5 py-1.5 text-[11px] text-slate-500">
          <span>Mod: {sourceMode ? "HTML Kaynak" : "Görsel WYSIWYG"}</span>
          <span>{plainLength} karakter</span>
        </div>
      </div>
    </div>
  );
}
