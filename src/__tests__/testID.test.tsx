import React, { act } from 'react'
import { create, ReactTestRenderer, ReactTestRendererJSON } from 'react-test-renderer'
import { createStyled } from '../styled'

const { styled } = createStyled()

const Box = styled.View`
  padding: 5px;
`

function renderHostView(element: React.ReactElement) {
  let renderer!: ReactTestRenderer
  act(() => {
    renderer = create(element)
  })
  return renderer.toJSON() as ReactTestRendererJSON
}

describe('testID', () => {
  test('Should pass the testID from the babel plugin to the host view', () => {
    expect(renderHostView(<Box />).props.testID).toBe('testID.Box')
  })

  test('Should pass the testID from the babel plugin when the caller passes undefined', () => {
    expect(renderHostView(<Box testID={undefined} />).props.testID).toBe('testID.Box')
  })

  test('Should pass the testID of the caller instead of the testID from the babel plugin', () => {
    expect(renderHostView(<Box testID="Caller" />).props.testID).toBe('Caller')
  })
})
