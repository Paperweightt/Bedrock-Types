// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/sounds/sound_definitions.json
/**
 * The collection of sound definitions this resourcepack has defined.
 * Title: Sound Definitions
 */
export interface ResourceSoundsSoundDefinitionsDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED: sound definitions.
	 */
	sound_definitions?: { readonly [key: string]: Sound }
	/**
	 * UNDOCUMENTED: use legacy Maximum distance.
	 */
	__use_legacy_max_distance?: 'true' | 'false'
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Sound
 */
export interface Sound {
	/**
	 * Whenever or not use legacy distance checking.
	 */
	__use_legacy_max_distance?: 'true' | 'false'
	/**
	 * The category this sound belongs to, for the user to control the volume on.
	 */
	category?:
		| 'ambient'
		| 'block'
		| 'music'
		| 'weather'
		| 'ui'
		| 'bucket'
		| 'neutral'
		| 'player'
		| 'hostile'
		| 'record'
		| 'bottle'
	/**
	 * The collection of sounds minecraft can choice from.
	 */
	sounds: unknown
	/**
	 * UNDOCUMENTED.
	 */
	max_distance?: unknown
	/**
	 * UNDOCUMENTED.
	 */
	min_distance?: unknown
	/**
	 * UNDOCUMENTED.
	 */
	subtitle?: string
}
