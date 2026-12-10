import * as babel from '@babel/core'
import createPlugin from '../../babel-plugin'

const libraryFile = ["import styled from '@sweatco/styled'", 'const Box = styled.View`color: red;`'].join('\n')

const styledComponentsFile = [
  "import styled, { css } from 'styled-components/native'",
  'const Box = styled.View`color: red;`',
  'const mixin = css`color: red;`',
].join('\n')

const transform = (code: string, plugins: babel.PluginItem[]) =>
  babel.transformSync(code, { babelrc: false, configFile: false, plugins })?.code

describe('babel plugin', () => {
  test('transforms only the files that import the library', () => {
    const plugin = createPlugin(babel, {})
    const plugins = [() => plugin]

    expect(transform(libraryFile, plugins)).toMatch(/\(\{\s*color: "red"\s*\}\)/)
    expect(transform(styledComponentsFile, plugins)).toBe(transform(styledComponentsFile, []))
  })

  test('transforms a file that imports @sweatco/styled/native', () => {
    const nativeFile = ["import styled from '@sweatco/styled/native'", 'const Box = styled.View`color: red;`'].join('\n')

    expect(transform(nativeFile, [createPlugin])).toMatch(/\(\{\s*color: "red"\s*\}\)/)
  })
})
