import React, { act } from 'react'
import { Text } from 'react-native'
import { create, ReactTestRenderer } from 'react-test-renderer'
import { createStyled } from '../styled'

const { styled } = createStyled()

const Box = styled.View`
  padding: 5px;
`

function Probe(_props: { theme?: { color: string } }) {
  return null
}

const StyledProbe = styled(Probe)`
  padding: 5px;
`

function render(element: React.ReactElement) {
  let renderer!: ReactTestRenderer
  act(() => {
    renderer = create(element)
  })
  return renderer
}

function renderHostView(element: React.ReactElement) {
  const json = render(element).toJSON()
  if (json === null || Array.isArray(json)) {
    throw new Error('Expected one host view')
  }
  return json
}

describe('forwarded props', () => {
  test('Should not pass the theme to the rendered component', () => {
    const probe = render(<StyledProbe />).root.findByType(Probe)

    expect(Object.keys(probe.props)).not.toContain('theme')
  })

  test('Should pass the theme of the caller to the rendered component', () => {
    const theme = { color: 'red' }
    const probe = render(<StyledProbe theme={theme} />).root.findByType(Probe)

    expect(probe.props.theme).toBe(theme)
  })

  test('Should render the as component without the as prop', () => {
    const host = renderHostView(<Box as={Text} />)

    expect(host.type).toBe(renderHostView(<Text />).type)
    expect(Object.keys(host.props)).not.toContain('as')
  })

  test('Should render the as styled component with its host type', () => {
    const Label = styled.Text`
      color: red;
    `
    const host = renderHostView(<Box as={Label} />)

    expect(host.type).toBe(renderHostView(<Text />).type)
  })
})
