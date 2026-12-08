import React, { PropsWithChildren, createElement, useContext } from 'react'
import type { StyleProp } from 'react-native'
import {
  AnyComponent,
  AnyTheme,
  BaseObject,
  InnerAttrs,
  Interpolation,
  Styled,
  Styles,
  Themed,
  UnknownProps,
  AsComponentProps,
  UnknownStyles,
  StyledObject,
  StyledComponent,
  AnyStyleProps,
  Meta,
} from './types'
import { buildPropsFromAttrs } from './buildPropsFromAttrs'
import { substitute, runtime, mixin } from './parsers'
import { createTheme } from './theme'
import { buildDynamicStyles } from './buildDynamicStyles'
import { isFunction, isStyledComponent } from './utils'
import { injectReciverPathToStack } from './reactDevToolHacks'
import { getStyledDisplayName } from './getStyledDisplayName'

const methods = {
  substitute,
  runtime,
  mixin,
}

const shortcutNames = [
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

type Shortcuts<Theme extends AnyTheme> = {
  [K in (typeof shortcutNames)[number]]: Styled<(typeof import('react-native'))[K], Theme>
}

// An interface, so tsc writes it by name in the .d.ts. Without its export, the build fails with TS4023.
export interface StyledFactory<Theme extends AnyTheme> extends Shortcuts<Theme> {
  <C extends AnyComponent>(Component: C): Styled<C, Theme>
}

export function createStyled<Theme extends AnyTheme>() {
  const { ThemeContext, ThemeProvider } = createTheme<Theme>()

  function styled<C extends AnyComponent>(Component: C): Styled<C, Theme> {
    function innerStyled(initialStyles: UnknownStyles, attrs: InnerAttrs[] = [], meta?: Meta) {
      if (process.env.NODE_ENV !== 'production') {
        if (typeof initialStyles !== 'object' || Array.isArray(initialStyles)) {
          throw new Error('It seems you forgot to add babel plugin.')
        }
      }
      initialStyles = isStyledComponent(Component) ? { ...Component.styles, ...initialStyles } : initialStyles
      attrs = isStyledComponent(Component) ? [...Component.attrs, ...attrs] : attrs
      const hasDynamicStyles = Object.keys(initialStyles).some((key) => isFunction(initialStyles[key]))
      const fixedStyle = hasDynamicStyles ? undefined : initialStyles
      const origin = isStyledComponent(Component) ? Component.origin : Component

      const testID = meta?.testID ?? attrs.find((attr: any): attr is { testID: string } => attr.testID)?.testID

      // Component
      type ThemedProps = Themed<UnknownProps, Theme>
      const StyledComponent = React.forwardRef<
        unknown,
        PropsWithChildren<UnknownProps & { theme?: Theme } & AnyStyleProps & AsComponentProps>
      >(
        (props, ref) => {
          try {
            const theme = useContext(ThemeContext)
            let resolvedProps: ThemedProps = Object.assign({}, props, { theme, ref })
            let style: StyleProp<UnknownStyles> = fixedStyle

            if (testID && props.testID === undefined) {
              resolvedProps.testID = testID
            }

            if (attrs.length > 0) {
              resolvedProps = buildPropsFromAttrs(resolvedProps, attrs)
            }
            if (hasDynamicStyles) {
              style = buildDynamicStyles(resolvedProps, initialStyles)
            }

            const styleFromProps = props.style
            if (styleFromProps) {
              style = ([style] as Array<StyleProp<UnknownStyles>>).concat(styleFromProps)
            }
            resolvedProps.style = style

            const { as: asComponent, theme: _theme, ...elementProps } = resolvedProps
            if (props.theme !== undefined) {
              elementProps.theme = props.theme
            }
            return createElement((asComponent ?? origin) as AnyComponent, elementProps)
          } catch (error: unknown) {
            injectReciverPathToStack(error, meta?.reciverFrames)
            throw error
          }
        }
      ) as StyledComponent

      let displayName = meta?.displayName ?? getStyledDisplayName(Component)
      if (process.env.NODE_ENV !== 'production' && !displayName.startsWith('TestID') && testID) {
        displayName = `TestID(${displayName})`
      }

      StyledComponent.displayName = displayName
      StyledComponent.isStyled = true
      StyledComponent.styles = initialStyles
      StyledComponent.attrs = attrs
      StyledComponent.origin = origin
      return StyledComponent
    }
    const attrs = (styled: typeof innerStyled) => (attrsOrAttrsFn: InnerAttrs) => {
      const styledWithAttrs = (styles: UnknownStyles, attrs: InnerAttrs[] = [], meta?: Meta) => {
        return styled(styles, [attrsOrAttrsFn].concat(attrs), meta)
      }
      // @ts-expect-error
      styledWithAttrs.attrs = attrs(styledWithAttrs)
      styledWithAttrs.meta = (meta: Meta) => (
        (styles: UnknownStyles, attrs: InnerAttrs[] = []) => styledWithAttrs(styles, attrs, meta)
      )

      return styledWithAttrs
    }
    innerStyled.attrs = attrs(innerStyled)
    innerStyled.meta = (meta: Meta) => (styles: UnknownStyles, attrs: InnerAttrs[] = []) => innerStyled(styles, attrs, meta)
    // We use as unknown as Type constraction here becasue
    // it is expected that argument so the styled function is transformed to an Array<Array> type during Babel transpilation.
    return innerStyled as unknown as Styled<C, Theme>
  }

  // A read of a react-native export loads its module and can log a deprecation warning, so read it on the first use of
  // the shortcut. Use require: with experimentalImportSupport, Metro reads every named import when this module loads.
  for (const name of shortcutNames) {
    Object.defineProperty(styled, name, {
      configurable: true,
      enumerable: true,
      get() {
        const value = styled(require('react-native')[name])
        Object.defineProperty(styled, name, { value, writable: true })
        return value
      },
    })
  }

  function css<Props extends object = BaseObject>(
    _styles: Styles<Themed<Props, Theme>>,
    ..._interpolations: Array<Interpolation<Themed<Props, Theme>>>
  ) {
    return _styles as StyledObject<Props>
  }

  const keys = Object.keys(methods) as Array<keyof typeof methods>
  for (const method of keys) {
    // @ts-expect-error
    styled[method] = methods[method]
    // @ts-expect-error
    css[method] = methods[method]
  }

  // Keep the type annotation. Without it, tsc infers the type of styled and can expand it in the .d.ts of src/index.ts,
  // with the react-native types of the build and not of the app. The build still passes. The annotation also checks
  // styled against the call signature of StyledFactory.
  const styledFactory: StyledFactory<Theme> = styled as typeof styled & Shortcuts<Theme>
  return { styled: styledFactory, ThemeProvider, ThemeContext, css }
}
