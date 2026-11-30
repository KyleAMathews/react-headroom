import { useRef, useState } from 'react'
import Headroom, { useHeadroom } from 'react-headroom'

const REPO = 'https://github.com/KyleAMathews/react-headroom'

const BEHAVIOR = [
  [
    'At the top',
    'At or above pinStart the header sits in its place in the page.',
  ],
  [
    'Scrolling down',
    'Past the header (its height plus pinStart) it slides out of view. A shown header hides only when one frame moves more than downTolerance.',
  ],
  [
    'Scrolling up',
    'A hidden header slides back when one frame moves more than upTolerance, or when you are back inside its region.',
  ],
  [
    'Tolerances are a speed',
    'upTolerance and downTolerance are pixels per animation frame, not a distance in total: a slow scroll up does not show the header.',
  ],
  [
    'Overscroll',
    'The bounce past the top or bottom on macOS and iOS changes nothing.',
  ],
  ['Keyboard', 'Tabbing into a hidden header shows it.'],
]

const NUMBERS = [
  ['pinStart', 0, 400],
  ['upTolerance', 0, 50],
  ['downTolerance', 0, 50],
]
const SWITCHES = ['pin', 'disable', 'matchScrollSpeed']

export default function App() {
  const [options, setOptions] = useState({
    pinStart: 0,
    upTolerance: 5,
    downTolerance: 0,
    pin: false,
    disable: false,
    matchScrollSpeed: false,
  })
  const [events, setEvents] = useState([])
  const note = name =>
    setEvents(list =>
      [`${new Date().toLocaleTimeString()}  ${name}`, ...list].slice(0, 5)
    )
  const set = (key, value) => setOptions(o => ({ ...o, [key]: value }))

  return (
    <>
      <Headroom
        {...options}
        onPin={() => note('onPin')}
        onUnpin={() => note('onUnpin')}
        onUnfix={() => note('onUnfix')}
      >
        <header className="site-header">
          <strong>react-headroom</strong>
          <nav>
            <a href="#options">Options</a>
            <a href="#hook">useHeadroom</a>
            <a href={REPO}>GitHub</a>
          </nav>
        </header>
      </Headroom>

      <main>
        <section className="intro">
          <h1>Hide your header until you need it</h1>
          <p>
            Scroll down and the header above slides out of view. Scroll back up
            and it slides back in.
          </p>
          <pre>
            <code>npm install react-headroom</code>
          </pre>
          <pre>
            <code>{`import Headroom from 'react-headroom'

<Headroom>
  <header>…</header>
</Headroom>`}</code>
          </pre>
        </section>

        <section id="options" className="panel">
          <h2>Try the options</h2>
          <div className="controls">
            {NUMBERS.map(([key, min, max]) => (
              <label key={key}>
                <span>{key}</span>
                <input
                  type="number"
                  min={min}
                  max={max}
                  value={options[key]}
                  onChange={e => set(key, Number(e.target.value))}
                />
              </label>
            ))}
            {SWITCHES.map(key => (
              <label key={key} className="switch">
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={e => set(key, e.target.checked)}
                />
                <span>{key}</span>
              </label>
            ))}
          </div>
          <h3>Callbacks</h3>
          <ol className="events" aria-live="polite">
            {events.length === 0 ? (
              <li>Scroll to see onPin, onUnpin and onUnfix.</li>
            ) : (
              events.map((event, i) => <li key={events.length - i}>{event}</li>)
            )}
          </ol>
        </section>

        <section className="behavior">
          <h2>How it behaves</h2>
          <dl>
            {BEHAVIOR.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="hook" className="panel">
          <h2>useHeadroom, inside a scrolling box</h2>
          <p>
            Keep your own markup: the hook gives you the state, and{' '}
            <code>parent</code> points it at any scroller.
          </p>
          <ScrollingBox />
        </section>

        <footer>
          <a href={REPO}>Source and docs on GitHub</a>
        </footer>
      </main>
    </>
  )
}

function ScrollingBox() {
  const box = useRef(null)
  const { state, animated, transitionMs, ref } = useHeadroom({
    parent: () => box.current,
  })
  return (
    <div className="box" ref={box}>
      <header
        ref={ref}
        className={`box-header box-header--${state}`}
        style={{
          transition: animated
            ? `transform ${transitionMs}ms ease-in-out`
            : 'none',
        }}
      >
        state: <strong>{state}</strong>
      </header>
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>
          Line {i + 1}. Scroll this box: its header hides on the way down and
          comes back on the way up, while the page header stays where it is.
        </p>
      ))}
    </div>
  )
}
