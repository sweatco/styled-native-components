import React, { useRef } from 'react'
import styled from '@sweatco/styled'

export const ActivityIndicator = styled.ActivityIndicator``
export const Button = styled.Button``
export const DrawerLayoutAndroid = styled.DrawerLayoutAndroid``
export const FlatList = styled.FlatList``
export const Image = styled.Image``
export const ImageBackground = styled.ImageBackground``
export const KeyboardAvoidingView = styled.KeyboardAvoidingView``
export const Modal = styled.Modal``
export const Pressable = styled.Pressable``
export const RefreshControl = styled.RefreshControl``
export const SafeAreaView = styled.SafeAreaView``
export const ScrollView = styled.ScrollView``
export const SectionList = styled.SectionList``
export const Switch = styled.Switch``
export const Text = styled.Text``
export const TextInput = styled.TextInput``
export const TouchableHighlight = styled.TouchableHighlight``
export const TouchableOpacity = styled.TouchableOpacity``
export const TouchableWithoutFeedback = styled.TouchableWithoutFeedback``
export const View = styled.View``
export const VirtualizedList = styled.VirtualizedList``

// Each line gives every prop that one of the RN versions requires, so that only the ref or the named prop can fail it.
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
