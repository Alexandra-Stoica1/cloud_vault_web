import { z } from "zod"

// Same rules as the API (app/schemas/folder.py).
const name = z
  .string()
  .trim()
  .min(1, "Enter a folder name")
  .max(255, "Keep the name under 255 characters")
  .refine(
    (value) => value !== "." && value !== "..",
    "The name cannot be . or .."
  )
  .refine((value) => !/[/\\]/.test(value), "The name cannot contain / or \\")

export const folderNameSchema = z.object({ name })

export const moveFolderSchema = z.object({
  /** The new parent; "" = the bucket root. */
  parentId: z.string().transform((value) => value || null),
})

export type FolderNameValues = z.infer<typeof folderNameSchema>
export type MoveFolderValues = z.infer<typeof moveFolderSchema>
export type FolderField = keyof FolderNameValues | keyof MoveFolderValues
