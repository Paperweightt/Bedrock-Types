// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/sounds.json
/**
 * Sound definitions.
 * Title: Sounds.json
 */
export interface ResourceSoundsDocument {
	/**
	 * Block sound definitions.
	 */
	block_sounds?: {
		readonly [key: string]: {
			/**
			 * Specifying another block sound they should use sounds for if they do not define a sound themselves
			 * Title: Base
			 */
			base?: string
			volume?: Volume
			pitch?: Pitch
			/**
			 * Title: Events
			 */
			events?: { readonly [key: string]: SoundEvent }
		}
	}
	/**
	 * Entity sounds definitions.
	 */
	entity_sounds?: {
		defaults?: EntitySound
		/**
		 * Entities definitions.
		 * Title: Entities
		 */
		entities?: { readonly [key: string]: EntitySound }
	}
	/**
	 * Individual event sounds definitions.
	 */
	individual_event_sounds?: {
		/**
		 * Events.
		 * Title: Events
		 */
		events?: { readonly [key: string]: SoundEvent }
	}
	/**
	 * Interactive sounds definitions.
	 */
	interactive_sounds?: {
		/**
		 * Block sound definitions.
		 * Title: Block Sounds
		 */
		block_sounds?: {
			readonly [key: string]: {
				volume?: Volume
				pitch?: Pitch
				/**
				 * Title: Events
				 */
				events?: {
					readonly [key: string]:
						| string
						| {
								volume?: Volume
								/**
								 * The sound event described in sound_definitions.json
								 * Title: Sound Event
								 */
								sound?: string
								pitch?: Pitch
						  }
				}
			}
		}
		/**
		 * Entity sound definitions.
		 * Title: Entity Sounds
		 */
		entity_sounds?: {
			/**
			 * Default sound definitions.
			 * Title: Defaults
			 */
			defaults?: {
				volume?: Volume
				pitch?: Pitch
			}
			/**
			 * Entities sound definitions.
			 * Title: Entites Sounds
			 */
			entities?: {
				readonly [key: string]: {
					volume?: Volume
					pitch?: Pitch
					/**
					 * Title: Entity Events
					 */
					events?: { readonly [key: string]: { readonly [key: string]: string } }
				}
			}
		}
	}
}

export type Volume = number | readonly unknown[]

export type Pitch = number | readonly unknown[]

/**
 * A single sound event definition.
 */
export type SoundEvent =
	| string
	| {
			volume?: Volume
			/**
			 * The sound event described in sound_definitions.json
			 * Title: Sound Event
			 */
			sound: string
			pitch?: Pitch
	  }

/**
 * Entity sound definitions.
 * Title: Entity Sound
 */
export interface EntitySound {
	volume?: Volume
	pitch?: Pitch
	events?: { readonly [key: string]: SoundEvent }
	/**
	 * Defines sound variants based on the runtime entity
	 */
	variants?: {
		/**
		 * Key returning the enum string for variants, can use any Molang expression resulting in a string.
		 * Title: Key
		 */
		key?: string
		/**
		 * Contains key-value pairs of a variant identifier and the sound events it overrides
		 * Title: Map
		 */
		map?: {
			readonly [key: string]: {
				volume?: Volume
				pitch?: Pitch
				/**
				 * Title: Events
				 */
				events?: { readonly [key: string]: SoundEvent }
			}
		}
	}
}
