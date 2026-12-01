/**
 * The app compiles JSX through Next (tsconfig jsx: preserve). Under tsx in node --test, .tsx files
 * use the classic runtime, which needs a global React. Import this first in a render test.
 */
import * as React from 'react'
;(globalThis as { React?: typeof React }).React = React
