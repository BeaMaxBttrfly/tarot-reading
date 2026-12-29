import './App.scss';
import { useEffect, useReducer, useRef, useState } from 'react';
import { ReadingSetup } from './components/ReadingSetup';
import { ReadingRitual } from './components/ReadingRitual';
import { CardPicker } from './components/CardPicker';
import { ReadingResults } from './components/ReadingResults';
import { LearnTarot } from './components/LearnTarot';
import { deck } from './tarot/deck';
import { initialReadingState, readingReducer } from './tarot/reading';
import { cut, shuffle } from './tarot/shuffle';

function App() {
  const [page, setPage] = useState<'welcome' | 'reading' | 'learn'>('welcome');
  const [state, dispatch] = useReducer(
    readingReducer,
    undefined,
    initialReadingState,
  );
  const [significator, setSignificator] = useState('');
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const mainRef = useRef<HTMLElement>(null);
  const beginButtonRef = useRef<HTMLButtonElement>(null);
  const learnButtonRef = useRef<HTMLButtonElement>(null);
  const previousPage = useRef(page);

  useEffect(() => {
    if (page !== 'welcome') mainRef.current?.focus();
    else if (previousPage.current === 'learn') learnButtonRef.current?.focus();
    else if (previousPage.current === 'reading')
      beginButtonRef.current?.focus();
    previousPage.current = page;
  }, [page, state.stage]);

  function resetReading() {
    dispatch({ type: 'reset' });
    setSignificator('');
    setFacing('right');
  }

  function automaticRitual() {
    let remaining = [...state.remaining];
    const steps: (
      | { type: 'shuffle'; cards: typeof remaining }
      | { type: 'cut'; index: number }
    )[] = [];
    for (let step = state.ritualStep; step < 12; step++) {
      if (step % 2 === 0) {
        remaining = shuffle(remaining, Math.random);
        steps.push({ type: 'shuffle', cards: remaining });
      } else {
        const index = Math.floor(Math.random() * (remaining.length - 1)) + 1;
        remaining = cut(remaining, index);
        steps.push({ type: 'cut', index });
      }
    }
    dispatch({ type: 'automatic', steps });
  }

  return (
    <div className='app-shell'>
      <header className='site-header'>
        <a
          className='brand'
          href='#'
          onClick={(event) => {
            event.preventDefault();
            resetReading();
            setPage('welcome');
          }}
        >
          <span className='brand-mark'>✦</span>
          <span>
            THE <strong>ARCANA</strong>
          </span>
        </a>
        <span className='header-note'>AN INTUITIVE TAROT EXPERIENCE</span>
        <span className='header-stars' aria-hidden='true'>
          ✦ &nbsp; ☾ &nbsp; ✦
        </span>
      </header>
      <main ref={mainRef} tabIndex={-1} className='main-content'>
        {page === 'welcome' ? (
          <section className='welcome'>
            <div className='welcome-stars' aria-hidden='true'>
              ✧ &nbsp; ☾ &nbsp; ✧
            </div>
            <p className='eyebrow'>A LITTLE SPACE FOR SELF-DISCOVERY</p>
            <h1>
              Look within.
              <br />
              <em>Find your meaning.</em>
            </h1>
            <p className='lead'>
              Take a little time for yourself, think about what’s on your mind,
              and let’s see what the cards have to say.
            </p>
            <div className='welcome-actions'>
              <button
                ref={beginButtonRef}
                className='primary-button'
                onClick={() => setPage('reading')}
              >
                Begin your reading <span aria-hidden='true'>↗</span>
              </button>
              <button
                ref={learnButtonRef}
                className='secondary-button'
                onClick={() => setPage('learn')}
              >
                Learn tarot
              </button>
            </div>
            <div className='hero-cards' aria-hidden='true'>
              <div className='hero-card card-left'>
                <div>
                  ✦<span>☾</span>THE MOON
                </div>
              </div>
              <div className='hero-card card-center'>
                <div>
                  ✦<span>☼</span>THE SUN
                </div>
              </div>
              <div className='hero-card card-right'>
                <div>
                  ✦<span>✧</span>THE STAR
                </div>
              </div>
            </div>
            <p className='welcome-footnote'>
              <span>✦</span> &nbsp; A RITUAL FOR REFLECTION &nbsp;{' '}
              <span>✦</span>
            </p>
          </section>
        ) : page === 'learn' ? (
          <LearnTarot onBack={() => setPage('welcome')} />
        ) : (
          <>
            {state.stage === 'setup' && (
              <ReadingSetup
                state={state}
                dispatch={dispatch}
                significator={significator}
                facing={facing}
                onSignificatorChange={setSignificator}
                onFacingChange={setFacing}
                onBack={() => setPage('welcome')}
                onStart={(significatorId, facing) =>
                  dispatch({
                    type: 'start',
                    cards:
                      state.spreadId === 'celtic-cross'
                        ? deck
                        : shuffle(deck, Math.random),
                    significatorId,
                    facing,
                  })
                }
              />
            )}
            {state.stage === 'ritual' && (
              <ReadingRitual
                state={state}
                dispatch={dispatch}
                onAutomatic={automaticRitual}
              />
            )}
            {(state.stage === 'drawing' || state.stage === 'ready') && (
              <CardPicker state={state} dispatch={dispatch} />
            )}
            {state.stage === 'results' && (
              <ReadingResults
                state={state}
                onReset={resetReading}
                onBack={() => dispatch({ type: 'back-to-ready' })}
              />
            )}
          </>
        )}
      </main>
      <footer className='site-footer'>
        <span>✦ &nbsp; THE ARCANA</span>
        <span>MADE FOR REFLECTION</span>
        <span>TRUST YOUR OWN JUDGEMENT &nbsp; ✦</span>
      </footer>
    </div>
  );
}

export default App;
