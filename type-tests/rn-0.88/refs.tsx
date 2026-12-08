import React, { useRef } from 'react'
import type * as RN from 'react-native'
import styled from '@sweatco/styled'

const ActivityIndicator = styled.ActivityIndicator``
const Button = styled.Button``
const DrawerLayoutAndroid = styled.DrawerLayoutAndroid``
const FlatList = styled.FlatList``
const Image = styled.Image``
const ImageBackground = styled.ImageBackground``
const KeyboardAvoidingView = styled.KeyboardAvoidingView``
const Modal = styled.Modal``
const Pressable = styled.Pressable``
const RefreshControl = styled.RefreshControl``
const SafeAreaView = styled.SafeAreaView``
const ScrollView = styled.ScrollView``
const SectionList = styled.SectionList``
const Switch = styled.Switch``
const Text = styled.Text``
const TextInput = styled.TextInput``
const TouchableHighlight = styled.TouchableHighlight``
const TouchableOpacity = styled.TouchableOpacity``
const TouchableWithoutFeedback = styled.TouchableWithoutFeedback``
const View = styled.View``
const VirtualizedList = styled.VirtualizedList``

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
    <View ref={view}>
      <ActivityIndicator ref={activityIndicator} />
      <Button ref={button} title="Button" />
      <DrawerLayoutAndroid ref={drawerLayoutAndroid} drawerPosition="left" renderNavigationView={() => <View />} />
      <FlatList ref={flatList} data={[1]} renderItem={() => null} />
      <Image ref={image} />
      <ImageBackground ref={imageBackground} />
      <KeyboardAvoidingView ref={keyboardAvoidingView} />
      <Modal ref={modal} />
      <Pressable ref={pressable} />
      <RefreshControl ref={refreshControl} refreshing={false} />
      <SafeAreaView ref={safeAreaView} />
      <ScrollView ref={scrollView} />
      <SectionList ref={sectionList} sections={[]} />
      <Switch ref={switchRef} />
      <Text ref={text} />
      <TextInput ref={textInput} />
      <TouchableHighlight ref={touchableHighlight} />
      <TouchableOpacity ref={touchableOpacity} />
      <TouchableWithoutFeedback>
        <View />
      </TouchableWithoutFeedback>
      <VirtualizedList ref={virtualizedList} getItem={() => null} getItemCount={() => 0} renderItem={() => null} />
    </View>
  )
}

export function Rejected() {
  const unrelated = useRef<{ unrelated: true }>(null)

  return (
    <>
      {/* @ts-expect-error */}
      <ActivityIndicator ref={unrelated} />
      {/* @ts-expect-error */}
      <Button ref={unrelated} title="Button" />
      {/* @ts-expect-error */}
      <DrawerLayoutAndroid ref={unrelated} drawerPosition="left" renderNavigationView={() => <View />} />
      {/* @ts-expect-error */}
      <FlatList ref={unrelated} data={[1]} renderItem={() => null} />
      {/* @ts-expect-error */}
      <Image ref={unrelated} />
      {/* @ts-expect-error */}
      <ImageBackground ref={unrelated} />
      {/* @ts-expect-error */}
      <KeyboardAvoidingView ref={unrelated} />
      {/* @ts-expect-error */}
      <Modal ref={unrelated} />
      {/* @ts-expect-error */}
      <Pressable ref={unrelated} />
      {/* @ts-expect-error */}
      <RefreshControl ref={unrelated} refreshing={false} />
      {/* @ts-expect-error */}
      <SafeAreaView ref={unrelated} />
      {/* @ts-expect-error */}
      <ScrollView ref={unrelated} />
      {/* @ts-expect-error */}
      <SectionList ref={unrelated} sections={[]} />
      {/* @ts-expect-error */}
      <Switch ref={unrelated} />
      {/* @ts-expect-error */}
      <Text ref={unrelated} />
      {/* @ts-expect-error */}
      <TextInput ref={unrelated} />
      {/* @ts-expect-error */}
      <TouchableHighlight ref={unrelated} />
      {/* @ts-expect-error */}
      <TouchableOpacity ref={unrelated} />
      {/* @ts-expect-error TouchableWithoutFeedback takes no ref */}
      <TouchableWithoutFeedback ref={unrelated}>
        <View />
      </TouchableWithoutFeedback>
      {/* @ts-expect-error */}
      <View ref={unrelated} />
      {/* @ts-expect-error */}
      <VirtualizedList ref={unrelated} getItem={() => null} getItemCount={() => 0} renderItem={() => null} />
      {/* @ts-expect-error */}
      <View notAProp />
      {/* @ts-expect-error */}
      <TextInput value={1} />
    </>
  )
}
