import { View } from 'react-native'
import { createStyled } from '../styled'

const { styled } = createStyled()

const Box = styled(View)`
  padding: 1px;
`

// React component stacks and the React DevTools "view source" fallback call a render function
// with no props and no hooks dispatcher, and read the stack frame right above this root frame.
function probedFrame(render: (...args: unknown[]) => unknown) {
  const RunInRootFrame = {
    DetermineComponentFrameRoot() {
      try {
        render()
      } catch (error) {
        return error as Error
      }
    },
  }
  const lines = RunInRootFrame.DetermineComponentFrameRoot()?.stack?.split('\n') ?? []
  return lines[lines.findIndex((line) => line.includes('DetermineComponentFrameRoot')) - 1]
}

describe('source location', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('a stack probe of a styled component lands on its definition', () => {
    expect(probedFrame((Box as any).render)).toMatch(/sourceLocation\.test\.tsx:6:/)
  })
})
