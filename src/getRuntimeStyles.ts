import { getStylesForProperty } from 'css-to-react-native'

export const getRuntimeStyles = (key: string, value: unknown) => {
  if (key === 'boxShadow') {
    return { boxShadow: value }
  }

  try {
    if (typeof value === 'string' || typeof value === 'number') {
      return getStylesForProperty(key, String(value))
    }

    return { [key]: value }
  } catch (error) {
    if (__DEV__) {
      throw error
    }
  }
}
