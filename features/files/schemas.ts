import { z } from "zod"

// Same rules as the API (app/schemas/file.py).
const RESERVED_NAMES = new Set([".", ".."])

const filename = z
  .string()
  .trim()
  .min(1, "Enter a file name")
  .max(255, "Keep the name under 255 characters")
  .refine((value) => !RESERVED_NAMES.has(value), "The name cannot be . or ..")
  .refine((value) => !/[/\\]/.test(value), "The name cannot contain / or \\")
  .refine((value) => !value.endsWith("."), "The name cannot end with a dot")

export const fileNameSchema = z.object({ filename })

export const moveFileSchema = z.object({
  /** The new folder; "" = the bucket root. */
  folderId: z.string().transform((value) => value || null),
})

/** Checked before step 1 of an upload, so a bad name fails without a request. */
export const startUploadSchema = z.object({
  filename,
  sizeBytes: z.number().int().min(0),
  contentType: z.string().max(255).nullable(),
  folderId: z.string().nullable(),
})

export type FileNameValues = z.infer<typeof fileNameSchema>
export type MoveFileValues = z.infer<typeof moveFileSchema>
export type FileField = keyof FileNameValues | keyof MoveFileValues
