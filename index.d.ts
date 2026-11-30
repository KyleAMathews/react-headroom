import * as React from 'react'

/** The header's state: in its place, shown (fixed at the top), or hidden. */
export type HeadroomState = 'unfixed' | 'pinned' | 'unpinned'

/** The behavior options that `<Headroom>` and `useHeadroom` share. */
export interface HeadroomOptions {
  /**
   * The scroller to follow (default: the window). A window, its `document`,
   * `documentElement` or `body` mean that window's page. It may return
   * nothing while a ref is not attached yet; it is looked up again each frame.
   */
  parent?: () => Window | Document | Element | null | undefined
  /** Keep the header shown: pinned below `pinStart`, in place above it. */
  pin?: boolean
  /** Keep the header in place and stop listening to scrolling. */
  disable?: boolean
  /** px one animation frame must move up to show a hidden header. Default 5. */
  upTolerance?: number
  /** px one animation frame must move down to hide a shown header. Default 0. */
  downTolerance?: number
  /** The scroll position (px) where pinning starts and stops. Default 0. */
  pinStart?: number
  /**
   * Track the header's height (with a ResizeObserver; without one, on window
   * resize). With false, the height measured at mount is kept. Default true.
   */
  calcHeightOnResize?: boolean
  /** Time the slide to the scroll speed (100 to 400 ms) instead of 200 ms. */
  matchScrollSpeed?: boolean
  /** Called when the header is shown. */
  onPin?: () => void
  /** Called when the header is hidden. */
  onUnpin?: () => void
  /** Called when the header goes back in place. */
  onUnfix?: () => void
}

/** Replacements for any of the default class names (for CSS Modules). */
export interface HeadroomClassNames {
  /** Default `headroom-wrapper`. */
  wrapper?: string
  /** Default `headroom`. */
  header?: string
  /** Default `headroom--unfixed`. */
  unfixed?: string
  /** Default `headroom--pinned`. */
  pinned?: string
  /** Default `headroom--unpinned`. */
  unpinned?: string
  /** Default `headroom--scrolled`. */
  scrolled?: string
  /** Default `headroom--bottom`. */
  bottom?: string
  /** Default `headroom-disable-animation`. */
  disableAnimation?: string
}

export interface HeadroomProps
  extends
    HeadroomOptions,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  children?: React.ReactNode
  /**
   * How far the header slides up when hidden: a number (px) or a CSS length.
   * Default `'100%'`.
   */
  unpinnedOffset?: number | string
  /** Render no inline position, transform or transition. */
  disableInlineStyles?: boolean
  /** Replace any of the default class names. */
  classNames?: HeadroomClassNames
  /** Styles for the header, merged over the inline styles. */
  style?: React.CSSProperties
  /** Styles for the wrapper; a `height` here replaces the measured height. */
  wrapperStyle?: React.CSSProperties
  /** An extra class on the wrapper. */
  className?: string
  /** The wrapper's element type. Default `'div'`. */
  tag?: React.ElementType
}

/**
 * Hides its children's header while the user scrolls down, and shows it
 * again on the way up.
 */
export default class Headroom extends React.PureComponent<HeadroomProps> {
  /** Show the header. Does nothing while `pin` or `disable` is set. */
  pin(): void
  /** Hide the header. Does nothing while `pin` or `disable` is set. */
  unpin(): void
  /** Put the header back in place. Does nothing while `pin` or `disable` is set. */
  unfix(): void
}

export interface HeadroomHook {
  state: HeadroomState
  /**
   * Whether the last change slides (a pin, or a hide from pinned); undefined
   * before the first change.
   */
  animated: boolean | undefined
  /** How long the last slide lasts, in ms; undefined before the first slide. */
  transitionMs: number | undefined
  /** Attach to the header element: the hook measures it and watches focus. */
  ref: (element: HTMLElement | null) => void
}

/** The headroom state for a header you render yourself. */
export function useHeadroom(options?: HeadroomOptions): HeadroomHook
