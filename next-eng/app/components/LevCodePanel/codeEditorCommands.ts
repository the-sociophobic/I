import { useLayoutEffect, type RefObject } from 'react'

export const CodeEditorCommand = {
  Undo: 'UNDO',
  Redo: 'REDO',
  Blur: 'BLUR',
} as const

type CodeEditorCommand = typeof CodeEditorCommand[keyof typeof CodeEditorCommand]

export const commandFromKeyboard = (event: KeyboardEvent): CodeEditorCommand | undefined => {
  if (event.isComposing || event.altKey) return
  if (event.key === 'Escape') return CodeEditorCommand.Blur

  const key = event.key.toLowerCase()
  if (event.metaKey || event.ctrlKey) {
    if (key === 'z') return event.shiftKey ? CodeEditorCommand.Redo : CodeEditorCommand.Undo
    if (event.ctrlKey && !event.metaKey && !event.shiftKey && key === 'y') return CodeEditorCommand.Redo
  }
}

export const commandFromInput = (inputType: string): CodeEditorCommand | undefined => {
  if (inputType === 'historyUndo') return CodeEditorCommand.Undo
  if (inputType === 'historyRedo') return CodeEditorCommand.Redo
}

export const textCommandFromInput = (inputType: string) => {
  if (inputType === 'insertLineBreak' || inputType === 'insertParagraph') return 'lineBreak'
  if (inputType === 'deleteContentBackward') return 'backward'
  if (inputType === 'deleteContentForward') return 'forward'
}

export type TextInputCommand = NonNullable<ReturnType<typeof textCommandFromInput>>

export const useCodeEditorCommands = (
  editor: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  execute: (command: CodeEditorCommand) => void,
  editText: (command: TextInputCommand, input: HTMLTextAreaElement) => boolean,
) => {
  useLayoutEffect(() => {
    const element = editor.current
    if (!element || !enabled) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      const command = commandFromKeyboard(event)
      if (!command) return
      event.preventDefault()
      execute(command)
    }

    const onBeforeInput = (event: Event) => {
      if (!(event instanceof InputEvent) || event.defaultPrevented || !event.cancelable || event.isComposing) return
      if (!(event.target instanceof HTMLTextAreaElement)) return
      const command = textCommandFromInput(event.inputType)
      if (command && editText(command, event.target)) event.preventDefault()
    }

    const onInput = (event: Event) => {
      if (!(event instanceof InputEvent)) return
      const command = commandFromInput(event.inputType)
      if (!command) return

      // Let the native history cursor advance so the browser can offer the reverse action.
      // React's controlled value stays authoritative and must not record the native change as an edit.
      event.stopImmediatePropagation()
      const target = event.target
      if (target instanceof HTMLTextAreaElement && target.value !== target.defaultValue) {
        target.value = target.defaultValue
      }
      execute(command)
    }

    element.addEventListener('keydown', onKeyDown)
    element.addEventListener('beforeinput', onBeforeInput)
    element.addEventListener('input', onInput, true)
    return () => {
      element.removeEventListener('keydown', onKeyDown)
      element.removeEventListener('beforeinput', onBeforeInput)
      element.removeEventListener('input', onInput, true)
    }
  }, [editor, enabled, execute, editText])
}
