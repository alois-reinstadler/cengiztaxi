import { MediaQuery } from 'svelte/reactivity';

/**
 * Variant	Media query
 * @description sm	width < 40rem (640px)
 * @description md	width < 48rem (768px)
 * @description lg	width < 64rem (1024px)
 * @description xl	width < 80rem (1280px)
 * @description 2xl	width < 96rem (1536px)
 */

type Breakpoint = keyof typeof TAILWIND_BREAKPOINTS;

const TAILWIND_BREAKPOINTS = {
	sm: 40,
	md: 48,
	lg: 64,
	xl: 80,
	'2xl': 96
};

/**
 * Breakpoints
 * @description sm	width < 40rem (640px)
 * @description md	width < 48rem (768px)
 * @description lg	width < 64rem (1024px)
 * @description xl	width < 80rem (1280px)
 * @description 2xl	width < 96rem (1536px)
 */
export class UseBreakpoint extends MediaQuery {
	constructor(breakpoint: Breakpoint) {
		if (!TAILWIND_BREAKPOINTS[breakpoint]) throw new Error(`Invalid breakpoint: ${breakpoint}`);
		super(`max-width: ${TAILWIND_BREAKPOINTS[breakpoint]}rem`);
	}
}
