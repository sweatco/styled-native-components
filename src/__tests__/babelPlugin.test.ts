import * as babel from '@babel/core'
import createPlugin from '../../babel-plugin'

const fileImporting = (source: string) => [`import styled from '${source}'`, 'const Box = styled.View`color: red;`'].join('\n')

const styledComponentsFile = [
  "import styled, { css } from 'styled-components/native'",
  'const Box = styled.View`color: red;`',
  'const mixin = css`color: red;`',
].join('\n')

const transformedBox = /\(\{\s*color: "red"\s*\}\)/

// Jest cannot load the runtime plugin of the preset: it requires a JSON file without its extension.
const reactNativePreset: babel.PluginItem = ['module:@react-native/babel-preset', { enableBabelRuntime: false }]

const transform = (code: string, plugins: babel.PluginItem[], options: babel.TransformOptions = {}) =>
  babel.transformSync(code, { babelrc: false, configFile: false, plugins, ...options })?.code

describe('babel plugin', () => {
  test('transforms only the files that import the library', () => {
    const plugin = createPlugin(babel, {})
    const plugins = [() => plugin]

    expect(transform(fileImporting('@sweatco/styled'), plugins)).toMatch(transformedBox)
    expect(transform(styledComponentsFile, plugins)).toBe(transform(styledComponentsFile, []))
  })

  test('transforms a file that imports @sweatco/styled/native', () => {
    expect(transform(fileImporting('@sweatco/styled/native'), [createPlugin])).toMatch(transformedBox)
  })

  test('transforms a template that comes before the import', () => {
    const code = ['const Box = styled.View`color: red;`', "import styled from '@sweatco/styled'"].join('\n')

    expect(transform(code, [createPlugin])).toMatch(transformedBox)
  })

  test('leaves a styled-components file that imports only types from the library untouched', () => {
    const code = ["import type { DefaultTheme } from '@sweatco/styled'", styledComponentsFile].join('\n')
    const options: babel.TransformOptions = { filename: 'Box.tsx', presets: [reactNativePreset] }

    expect(transform(code, [createPlugin], options)).toBe(transform(code, [], options))
  })

  test('leaves a styled-components Flow file with a type import below the template untouched', () => {
    const code = [styledComponentsFile, "import type { DefaultTheme } from '@sweatco/styled'"].join('\n')
    const options: babel.TransformOptions = { filename: 'Box.js', presets: [reactNativePreset] }

    expect(transform(code, [createPlugin], options)).toBe(transform(code, [], options))
  })

  test('transforms a file whose import a later plugin rewrites to the library', () => {
    const rewriteImport = (): babel.PluginObj => ({
      visitor: {
        Program(path) {
          path.traverse({
            ImportDeclaration({ node }) {
              if (node.source.value === '@app/styled') {
                node.source.value = '@sweatco/styled'
              }
            },
          })
        },
      },
    })

    expect(transform(fileImporting('@app/styled'), [createPlugin, rewriteImport])).toMatch(transformedBox)
  })
})
