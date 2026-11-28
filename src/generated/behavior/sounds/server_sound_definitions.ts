// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\sounds\server_sound_definitions.json
/**
 * Lets behavior packs declare server-side sound definitions for sounds played from script.
 * Title: Server Sound Definitions
 */
export interface BehaviorSoundsServerSoundDefinitionsDocument {
	format_version?: FormatVersion
	/**
	 * Lets behavior packs declare server-side sound definitions for sounds played from script.
	 */
	'minecraft:server_sound_definitions'?: readonly Definition[]
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Server Sound Definition
 * Title: Definition
 */
export interface Definition {
	/**
	 * Unique identifier
	 */
	sound_event_name: Identifier
	duration_info?: {
		/**
		 * Controls how playback time is tracked. A mode of `game_time` means the duration is tracked by ticks A mode of `real_time` means the duration is tracked by wall-clock time
		 * Title: Mode
		 */
		mode: 'game_time' | 'real_time'
		/**
		 * Duration of the sound event
		 * Title: Seconds
		 */
		seconds: number
	}
	/**
	 * Describes the music content of the sound
	 */
	music_info?: {
		/**
		 * Musical genres applicable to the sound event
		 * Title: Genres
		 */
		genres?: readonly string[]
		/**
		 * Moods applicable to the sound event
		 * Title: Moods
		 */
		moods?: readonly string[]
		/**
		 * The artist behind the sound event
		 * Title: Artist
		 */
		artist?: string
		/**
		 * The title of the sound event
		 * Title: Title
		 */
		title?: string
	}
	/**
	 * An optional map where each entry is a tag name mapped to either a single string value or an array of string values, letting behavior packs attach arbitrary metadata to a server sound definition
	 */
	tags?: { readonly [key: string]: string | readonly string[] }
	/**
	 * Specifies an XZ range in blocks. When set, a broadcast play sound is delivered to players within this range of the sound
	 */
	broadcast_range?: number
}

/**
 * A minecraft identifier.
 */
export type Identifier = string
