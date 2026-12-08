// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/animations/animations.json
/**
 * An animation definition for an entity.
 * Title: Animation
 */
export interface BehaviorAnimationsDocument {
	format_version: FormatVersion
	/**
	 * The animation specification.
	 */
	animations: {
		readonly [key: string]: {
			/**
			 * The time in seconds this animation will last.
			 * Title: Animation Length
			 */
			animation_length?: number
			/**
			 * If set to true, this animation will loop (as long as it remains active).
			 * Title: Loop
			 */
			loop?: boolean
			/**
			 * A timeline specification, where property names are timestamps.
			 * Title: Timeline
			 */
			timeline?: { readonly [key: string]: Commands | readonly Commands[] }
			/**
			 * How time passes when playing the animation. Defaults to `query.anim_time + query.delta_time` which means advance in seconds.
			 * Title: Animation Time Update
			 */
			anim_time_update?: MolangNumber
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The event or commands to execute.
 */
export type Commands = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number
