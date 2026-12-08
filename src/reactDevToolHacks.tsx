/**
 * React component stacks and React DevTools "view source" call a render with no props
 * and report the stack frame right above the caller.
 * Reference: https://github.com/facebook/react/blob/4f604941569d2e8947ce1460a0b2997e835f37b9/packages/react-devtools-shared/src/backend/shared/DevToolsComponentStackFrame.js#L54
 */
export function stripRenderFrame(error: Error): Error {
  const [header, definitionFrame, renderFrame, ...callerFrames] = error.stack?.split('\n') ?? []
  // A JSC stack has no header line, so its lines do not match these names.
  if ([definitionFrame, renderFrame, callerFrames[0]].every((line) => line?.trimStart().startsWith('at '))) {
    error.stack = [header, definitionFrame, ...callerFrames].join('\n')
  }
  return error
}
