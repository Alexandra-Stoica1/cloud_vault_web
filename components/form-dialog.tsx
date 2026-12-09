"use client"

import { useCallback, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

/** What the form inside a FormDialog receives. */
export type DialogFormProps = {
  /** Closes the dialog; the form calls it after a successful save. */
  onSuccess: () => void
  /** The Cancel button, rendered next to the submit button. */
  secondaryAction: ReactNode
}

type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  /** Renders the form with the props that close the dialog. */
  children: (form: DialogFormProps) => ReactNode
}

/**
 * Dialog that holds a form. The form is mounted only while the dialog is open,
 * so every opening starts with fresh values and no old errors.
 */
export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: FormDialogProps) {
  const close = useCallback(() => onOpenChange(false), [onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children({
          onSuccess: close,
          secondaryAction: (
            <DialogClose render={<Button variant="outline" className="h-10" />}>
              Cancel
            </DialogClose>
          ),
        })}
      </DialogContent>
    </Dialog>
  )
}
