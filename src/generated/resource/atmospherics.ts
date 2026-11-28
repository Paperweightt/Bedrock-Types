// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\atmospherics\atmospherics.json
/**
 * The properties of the atmosphere
 * Title: Atmospherics
 */
export interface ResourceAtmosphericsDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:atmosphere_settings'?: {
		/**
		 * Contains non-component settings for the atmosphere settings.
		 * Title: Atmosphere Description
		 */
		description: {
			/**
			 * The identifier for these atmosphere settings.
			 * Title: Identifier
			 */
			identifier: string
		}
		/**
		 * How the atmosphere is divided up
		 * Title: Horizon Blend Stops
		 */
		horizon_blend_stops?: {
			min?: Record<string, unknown> | number
			start?: Record<string, unknown> | number
			mie_start?: Record<string, unknown> | number
			max?: Record<string, unknown> | number
		}
		rayleigh_strength?: Record<string, unknown> | number
		sun_mie_strength?: Record<string, unknown> | number
		moon_mie_strength?: Record<string, unknown> | number
		sun_glare_shape?: Record<string, unknown> | number
		sky_zenith_color?: Record<string, unknown> | LightingColor
		sky_horizon_color?: Record<string, unknown> | LightingColor
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The color of the light emitted by the block, in RGB format or hex format.
 */
export type LightingColor = string | readonly unknown[]
