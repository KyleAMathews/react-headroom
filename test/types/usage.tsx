// A consumer of the published types, checked with tsc. It imports the
// package by its name, through its exports' types condition, and uses
// every prop the README documents, the instance methods and the hook, and
// each @ts-expect-error marks a use the types must reject.
import { useRef } from 'react'
import Headroom, {
  useHeadroom,
  type HeadroomProps,
  type HeadroomState,
} from 'react-headroom'

export function Page() {
  const headroom = useRef<Headroom>(null)
  const container = useRef<HTMLDivElement>(null)
  const props: HeadroomProps = {
    parent: () => container.current,
    pin: false,
    disable: false,
    upTolerance: 5,
    downTolerance: 0,
    pinStart: 0,
    calcHeightOnResize: true,
    matchScrollSpeed: true,
    onPin: () => {},
    onUnpin: () => {},
    onUnfix: () => {},
    unpinnedOffset: '100%',
    disableInlineStyles: false,
    classNames: { wrapper: 'w', pinned: 'p', disableAnimation: 'd' },
    style: { zIndex: 2 },
    wrapperStyle: { height: 0 },
    className: 'extra',
    tag: 'header',
    id: 'site-header',
  }
  headroom.current?.pin()
  headroom.current?.unpin()
  headroom.current?.unfix()
  return (
    <div ref={container}>
      <Headroom
        ref={headroom}
        {...props}
        unpinnedOffset={48}
        parent={() => window}
      >
        <h1>Title</h1>
      </Headroom>
      <Headroom parent={() => document.body} />
      {/* @ts-expect-error an option the component does not have */}
      <Headroom pinAt={10} />
      {/* @ts-expect-error a tolerance is a number of px */}
      <Headroom upTolerance="5" />
    </div>
  )
}

export function Header() {
  const { state, animated, transitionMs, ref } = useHeadroom({ pinStart: 100 })
  const shown: HeadroomState = state
  // @ts-expect-error 'hidden' is not a state
  const wrong: HeadroomState = 'hidden'
  const ms: number = transitionMs ?? 200
  return (
    <header
      ref={ref}
      data-state={shown}
      data-wrong={wrong}
      style={{ transition: animated ? `transform ${ms}ms` : 'none' }}
    />
  )
}

useHeadroom()
// @ts-expect-error parent is a function that returns the scroller
useHeadroom({ parent: window })
