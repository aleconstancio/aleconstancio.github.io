declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface Platform {}
	}

	interface ViewTransition {
		readonly finished: Promise<void>
		readonly updateCallbackDone: Promise<void>
		skipTransition(): void
	}

	interface Document {
		startViewTransition?: (callback: () => void | Promise<void>) => ViewTransition
	}
}

export {}
