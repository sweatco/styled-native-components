import { createStyled } from '../styled'
import { buildDynamicStyles } from '../buildDynamicStyles'

const { css } = createStyled()
const props = { theme: {} }

describe('box-shadow', () => {
  test('Should give the boxShadow prop and no legacy shadow props (breaking change)', () => {
    const styles = css`
      box-shadow: 0 2px 4px red;
    `

    expect(buildDynamicStyles(props, styles)).toStrictEqual({
      boxShadow: '0 2px 4px red',
    })
  })

  test('Should pass inset, spread and a list of shadows', () => {
    const styles = css`
      box-shadow: inset 0 0 0 1px red, 0 2px 4px rgba(0, 0, 0, 0.5);
    `

    expect(buildDynamicStyles(props, styles)).toStrictEqual({
      boxShadow: 'inset 0 0 0 1px red, 0 2px 4px rgba(0, 0, 0, 0.5)',
    })
  })

  test('Should pass none', () => {
    const styles = css`
      box-shadow: none;
    `

    expect(buildDynamicStyles(props, styles)).toStrictEqual({
      boxShadow: 'none',
    })
  })

  test('Should substitute static values inside the shadow', () => {
    const styles = css`
      box-shadow: 0 0 ${4}px ${'red'};
    `

    expect(buildDynamicStyles(props, styles)).toStrictEqual({
      boxShadow: '0 0 4px red',
    })
  })

  test('Should substitute a function inside the shadow', () => {
    const styles = css<{ color: string }>`
      box-shadow: 0 0 4px ${(p) => p.color};
    `

    expect(buildDynamicStyles({ ...props, color: 'red' }, styles)).toStrictEqual({
      boxShadow: '0 0 4px red',
    })
  })

  test('Should pass a shadow string from a function', () => {
    const styles = css<{ shadow: string }>`
      box-shadow: ${(p) => p.shadow};
    `

    expect(buildDynamicStyles({ ...props, shadow: 'inset 0 0 0 1px red' }, styles)).toStrictEqual({
      boxShadow: 'inset 0 0 0 1px red',
    })
  })

  test('Should pass an array of shadow objects from a function', () => {
    const shadow = [{ offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 1, color: 'red' }]
    const styles = css<{ shadow: typeof shadow }>`
      box-shadow: ${(p) => p.shadow};
    `

    expect(buildDynamicStyles({ ...props, shadow }, styles)).toStrictEqual({
      boxShadow: [{ offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 1, color: 'red' }],
    })
  })

  test('Should parse box-shadow in a string mixin', () => {
    const styles = css<{ active: boolean }>`
      ${(p) => p.active && 'box-shadow: 0 0 20px red'};
    `

    expect(buildDynamicStyles({ ...props, active: true }, styles)).toStrictEqual({
      boxShadow: '0 0 20px red',
    })
  })
})
