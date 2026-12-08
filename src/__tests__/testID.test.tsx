import React from 'react'
import { createStyled } from '../styled'
import { renderHostView } from './render'

const { styled } = createStyled()

const Box = styled.View`
  padding: 5px;
`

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
