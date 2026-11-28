// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\animation_controllers\animation_controller.json
/**
 * UNDOCUMENTED.
 * Title: Animation Controller
 */
export interface ResourceAnimationControllersAnimationControllerDocument {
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
					 * Title: Blend Transition
					 */
					blend_transition?: number | { readonly [key: string]: number }
					/**
					 * When blending a transition to another state, animate each euler axis through the shortest rotation, instead of by value.
					 * Title: Blend Via Shortest Path
					 */
					blend_via_shortest_path?: boolean
					/**
					 * The effects to be emitted.
					 * Title: Particle Effects
					 */
					particle_effects?: readonly particle_effect_spec[]
					/**
					 * Collection of sounds to trigger on entry to this animation state.
					 */
					sound_effects?: readonly {
						/**
						 * Valid sound effect names should be listed in the entity's resource_definition json file.
						 */
						effect: string
						/**
						 * The name of a locator on the actor where the effect should be located.
						 * Title: Locator
						 */
						locator?: string
					}[]
					/**
					 * The transition definition for.
					 * Title: Transition
					 */
					transitions?: readonly animationspec[]
					variables?: {
						readonly [key: string]: {
							input: MolangNumber
							/**
							 * Title: Remap Curve
							 */
							remap_curve?: { readonly [key: string]: number }
						}
					}
					/**
					 * Sets molang on data on entry.
					 * Title: On Entry
					 */
					on_entry?: readonly string[]
					/**
					 * Sets molang on data on exit.
					 * Title: On Exit
					 */
					on_exit?: readonly string[]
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

export type animationspec = string | { readonly [key: string]: Molang | number }

export interface particle_effect_spec {
	/**
	 * Set to false to have the effect spawned in the world without being bound to an actor (by default an effect is bound to the actor).
	 */
	bind_to_actor?: false
	/**
	 * The name of a particle effect that should be played.
	 */
	effect: string
	/**
	 * The name of a locator on the actor where the effect should be located.
	 */
	locator?: string
	/**
	 * A molang script that will be run when the particle emitter is initialized.
	 */
	pre_effect_script?: string
}

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * Molang definition.
 */
export type Molang = string
