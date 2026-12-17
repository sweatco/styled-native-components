import React, { useRef } from 'react'
import type * as RN from 'react-native'
import * as S from '../shared'

export function Refs() {
  const activityIndicator = useRef<RN.ActivityIndicator>(null)
  const button = useRef<RN.Button>(null)
  const drawerLayoutAndroid = useRef<RN.DrawerLayoutAndroid>(null)
  const flatList = useRef<RN.FlatList>(null)
  const image = useRef<RN.Image>(null)
  const imageBackground = useRef<RN.ImageBackground>(null)
  const keyboardAvoidingView = useRef<RN.KeyboardAvoidingView>(null)
  const modal = useRef<RN.Modal>(null)
  const pressable = useRef<RN.View>(null)
  const refreshControl = useRef<RN.RefreshControl>(null)
  const safeAreaView = useRef<RN.SafeAreaView>(null)
  const scrollView = useRef<RN.ScrollView>(null)
  const sectionList = useRef<RN.SectionList<unknown, unknown>>(null)
  const switchRef = useRef<RN.Switch>(null)
  const text = useRef<RN.Text>(null)
  const textInput = useRef<RN.TextInput>(null)
  const touchableHighlight = useRef<RN.View>(null)
  const touchableOpacity = useRef<RN.View>(null)
  const touchableWithoutFeedback = useRef<RN.TouchableWithoutFeedback>(null)
  const view = useRef<RN.View>(null)
  const virtualizedList = useRef<RN.VirtualizedList<unknown>>(null)

  return (
    <S.View ref={view}>
      <S.ActivityIndicator ref={activityIndicator} />
      <S.Button ref={button} title="Button" />
      <S.DrawerLayoutAndroid ref={drawerLayoutAndroid} renderNavigationView={() => <S.View />} />
      <S.FlatList ref={flatList} data={[1]} renderItem={() => null} />
      <S.Image ref={image} source={{ uri: 'https://example.com/a.png' }} />
      <S.ImageBackground ref={imageBackground} source={{ uri: 'https://example.com/a.png' }} />
      <S.KeyboardAvoidingView ref={keyboardAvoidingView} />
      <S.Modal ref={modal} />
      <S.Pressable ref={pressable} />
      <S.RefreshControl ref={refreshControl} refreshing={false} />
      <S.SafeAreaView ref={safeAreaView} />
      <S.ScrollView ref={scrollView} />
      <S.SectionList ref={sectionList} sections={[]} />
      <S.Switch ref={switchRef} />
      <S.Text ref={text} />
      <S.TextInput ref={textInput} />
      <S.TouchableHighlight ref={touchableHighlight} />
      <S.TouchableOpacity ref={touchableOpacity} />
      <S.TouchableWithoutFeedback ref={touchableWithoutFeedback}>
        <S.View />
      </S.TouchableWithoutFeedback>
      <S.VirtualizedList ref={virtualizedList} getItem={() => null} getItemCount={() => 0} renderItem={() => null} />
    </S.View>
  )
}
