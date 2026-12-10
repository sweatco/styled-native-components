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
    <View ref={view}>
      <ActivityIndicator ref={activityIndicator} />
      <Button ref={button} title="Button" />
      <DrawerLayoutAndroid ref={drawerLayoutAndroid} renderNavigationView={() => <View />} />
      <FlatList ref={flatList} data={[1]} renderItem={() => null} />
      <Image ref={image} source={{ uri: 'https://example.com/a.png' }} />
      <ImageBackground ref={imageBackground} source={{ uri: 'https://example.com/a.png' }} />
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
      <TouchableWithoutFeedback ref={touchableWithoutFeedback}>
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
      <DrawerLayoutAndroid ref={unrelated} renderNavigationView={() => <View />} />
      {/* @ts-expect-error */}
      <FlatList ref={unrelated} data={[1]} renderItem={() => null} />
      {/* @ts-expect-error */}
      <Image ref={unrelated} source={{ uri: 'https://example.com/a.png' }} />
      {/* @ts-expect-error */}
      <ImageBackground ref={unrelated} source={{ uri: 'https://example.com/a.png' }} />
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
      {/* @ts-expect-error */}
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
