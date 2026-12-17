import React, { useRef } from 'react'
import type * as RN from 'react-native'
import * as S from '../shared'

export function Refs() {
  const activityIndicator = useRef<RN.ActivityIndicatorInstance>(null)
  const button = useRef<RN.ButtonInstance>(null)
  // RN 0.88 types the ref of DrawerLayoutAndroid as the class instance, so RN.DrawerLayoutAndroidInstance fails on it too.
  const drawerLayoutAndroid = useRef<React.ComponentRef<typeof RN.DrawerLayoutAndroid>>(null)
  const flatList = useRef<RN.FlatListInstance>(null)
  const image = useRef<RN.ImageInstance>(null)
  const imageBackground = useRef<RN.ImageBackgroundInstance>(null)
  const keyboardAvoidingView = useRef<RN.KeyboardAvoidingViewInstance>(null)
  const modal = useRef<RN.ModalInstance>(null)
  const pressable = useRef<RN.PressableInstance>(null)
  const refreshControl = useRef<RN.RefreshControlInstance>(null)
  const safeAreaView = useRef<RN.SafeAreaViewInstance>(null)
  const scrollView = useRef<RN.ScrollViewInstance>(null)
  const sectionList = useRef<RN.SectionList<unknown, unknown>>(null)
  const switchRef = useRef<RN.SwitchInstance>(null)
  const text = useRef<RN.TextInstance>(null)
  const textInput = useRef<RN.TextInputInstance>(null)
  const touchableHighlight = useRef<RN.TouchableHighlightInstance>(null)
  const touchableOpacity = useRef<RN.TouchableOpacityInstance>(null)
  const view = useRef<RN.ViewInstance>(null)
  const virtualizedList = useRef<RN.VirtualizedListInstance>(null)

  return (
    <S.View ref={view}>
      <S.ActivityIndicator ref={activityIndicator} />
      <S.Button ref={button} title="Button" />
      <S.DrawerLayoutAndroid ref={drawerLayoutAndroid} drawerPosition="left" renderNavigationView={() => <S.View />} />
      <S.FlatList ref={flatList} data={[1]} renderItem={() => null} />
      <S.Image ref={image} />
      <S.ImageBackground ref={imageBackground} />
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
      <S.TouchableWithoutFeedback>
        <S.View />
      </S.TouchableWithoutFeedback>
      <S.VirtualizedList ref={virtualizedList} getItem={() => null} getItemCount={() => 0} renderItem={() => null} />
    </S.View>
  )
}
