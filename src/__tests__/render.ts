import React, { act } from 'react'
import { create, ReactTestRenderer } from 'react-test-renderer'

export function render(element: React.ReactElement) {
  let renderer!: ReactTestRenderer
  act(() => {
    renderer = create(element)
  })
  return renderer
}

export function renderHostView(element: React.ReactElement) {
  const json = render(element).toJSON()
  if (json === null || Array.isArray(json)) {
    throw new Error('Expected one host view')
  }
  return json
}
