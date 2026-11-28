// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\animation_controllers\animation_controller.json
/**
 * Animation controller for behaviors.
 * Title: Animation Controller
 */
export interface BehaviorAnimationControllersAnimationControllerDocument {
	format_version: FormatVersion
	/**
	 * The animation controllers schema for.
	 */
	animation_controllers: {
		readonly [key: string]: {
			/**
			 * The states of this animation controller.
			 * Title: States
			 */
			states: {
				readonly [key: string]: {
					/**
					 * The animations definition for.
					 * Title: Animations
					 */
					animations?: readonly animationspec[]
					/**
					 * Events, commands or transitions to preform on entry of this state.
					 * Title: On Entry
					 */
					on_entry?: readonly Commands[]
					/**
					 * Events, commands or transitions to preform on exit of this state.
					 * Title: On Exit
					 */
					on_exit?: readonly Commands[]
					/**
					 * The transition definition for.
					 * Title: Transition
					 */
					transitions?: readonly { readonly [key: string]: Molang }[]
				}
			}
			/**
			 * The state to start with, if not specified state at position 0 in the array is used.
			 * Title: Initial State
			 */
			initial_state?: string
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

export type animationspec = string | { readonly [key: string]: Molang }

/**
 * The event or commands to execute.
 */
export type Commands = string

/**
 * Molang definition.
 */
export type Molang = string
