import { createStyled } from '../styled'

const names = [
  'ActivityIndicator',
  'Button',
  'DrawerLayoutAndroid',
  'FlatList',
  'Image',
  'ImageBackground',
  'KeyboardAvoidingView',
  'Modal',
  'Pressable',
  'RefreshControl',
  'SafeAreaView',
  'ScrollView',
  'SectionList',
  'Switch',
  'Text',
  'TextInput',
  'TouchableHighlight',
  'TouchableOpacity',
  'TouchableWithoutFeedback',
  'View',
  'VirtualizedList',
] as const

function importWithProbe() {
  const reads: string[] = []
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  jest.resetModules()
  const RN = require('react-native')
  for (const name of names) {
    const desc = Object.getOwnPropertyDescriptor(RN, name)!
    Object.defineProperty(RN, name, {
      configurable: true,
      enumerable: true,
      get() {
        reads.push(name)
        return desc.get!.call(RN)
      },
    })
  }
  const { styled } = require('../index')
  return { styled, reads, warnings: warn.mock.calls }
}

describe('styled shortcuts', () => {
  afterEach(() => jest.restoreAllMocks())

  test('importing the library reads no react-native component and logs no warning', () => {
    const { reads, warnings } = importWithProbe()

    expect({ reads, warnings }).toEqual({ reads: [], warnings: [] })
  })

  test('the first read of a shortcut loads only its own component', () => {
    const { styled, reads, warnings } = importWithProbe()

    expect(styled.SafeAreaView).toBe(styled.SafeAreaView)
    expect(reads).toEqual(['SafeAreaView'])
    expect(warnings).toEqual([[expect.stringContaining('SafeAreaView has been deprecated')]])
  })

  test.each(names)('styled.%s wraps the react-native component of the same name', (name) => {
    jest.spyOn(console, 'warn').mockImplementation(() => {})
    const { styled } = createStyled()
    const component = require('react-native')[name]

    expect(component).toEqual(expect.anything())
    expect((styled[name] as any)({}).origin).toBe(component)
  })
})
