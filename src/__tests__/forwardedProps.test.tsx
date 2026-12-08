import React from 'react'
import { Text } from 'react-native'
import { createStyled } from '../styled'
import { render, renderHostView } from './render'

const { styled, ThemeProvider } = createStyled<{ color: string }>()

const Box = styled.View`
  padding: 5px;
`

function Probe(_props: { theme?: { color: string } }) {
  return null
}

const StyledProbe = styled(Probe)`
  padding: 5px;
`

describe('forwarded props', () => {
  test('Should not pass a theme key to the rendered component when the caller passes no theme', () => {
    const probe = render(<StyledProbe />).root.findByType(Probe)

    expect(probe.props).not.toHaveProperty('theme')
  })

  test('Should pass the theme of the caller to the rendered component', () => {
    const theme = { color: 'red' }
    const probe = render(<StyledProbe theme={theme} />).root.findByType(Probe)

    expect(probe.props.theme).toBe(theme)
  })

  test('Should give the context theme and the as prop to attrs and dynamic styles', () => {
    const describeProps = (props: { as?: React.ComponentType; theme: { color: string } }) =>
      `${props.theme.color} ${props.as === Probe ? 'Probe' : 'origin'}`
    const ThemedBox = styled.View.attrs((props) => ({ accessibilityLabel: describeProps(props) }))`
      font-family: ${(props) => describeProps(props)};
    `
    const probe = render(
      <ThemeProvider theme={{ color: 'blue' }}>
        <ThemedBox as={Probe} />
      </ThemeProvider>
    ).root.findByType(Probe)

    expect(probe.props.accessibilityLabel).toBe('blue Probe')
    expect(probe.props.style).toEqual({ fontFamily: 'blue Probe' })
  })

  test('Should render the as component without the as prop', () => {
    const host = renderHostView(<Box as={Text} />)

    expect(host.type).toBe(renderHostView(<Text />).type)
    expect(host.props).not.toHaveProperty('as')
  })

  test('Should render the as styled component with its host type', () => {
    const Label = styled.Text`
      color: red;
    `
    const host = renderHostView(<Box as={Label} />)

    expect(host.type).toBe(renderHostView(<Text />).type)
  })
})
