// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\fog\fog.json
/**
 * A rendering feature intended for obscuring the player's view distance, usually for colored atmospherics or for seamlessly occluding sharp boundaries such as unloaded chunks..
 * Title: Fog
 */
export interface ResourceFogDocument {
	format_version?: FormatVersion
	/**
	 * The definition of a single fog.
	 */
	'minecraft:fog_settings'?: {
		/**
		 * The identifying description of this fog settings.
		 * Title: Description
		 */
		description?: {
			/**
			 * The identifier for these fog settings. The identifier must include a namespace.
			 * Title: Identifier
			 */
			identifier?: FogIdentifier
		}
		/**
		 * The distance fog settings for different camera locations.
		 * Title: Distance
		 */
		distance?: {
			/**
			 * The fog settings when the camera is in the air.
			 * Title: Air
			 */
			air?: defaultFogSettings
			/**
			 *  The fog settings for when the camera is in the air with active weather (rain, snow, etc..).
			 * Title: Weather
			 */
			weather?: defaultFogSettings
			/**
			 * The fog settings when the camera is in water.
			 * Title: Water
			 */
			water?: defaultFogSettings
			/**
			 * The fog settings when the camera is in lava.
			 * Title: Lava
			 */
			lava?: defaultFogSettings
			/**
			 * The fog settings when the camera is in lava and the player has the lava resistance effect active.
			 * Title: Lava Resistance
			 */
			lava_resistance?: defaultFogSettings
			/**
			 * The fog settings when the camera is inside a Powder Snow block.
			 * Title: Powder Snow
			 */
			powder_snow?: defaultFogSettings
		}
		/**
		 * The volumetric fog settings.
		 * Title: Volumetric
		 */
		volumetric?: {
			/**
			 * The density settings for different camera locations.
			 * Title: Density
			 */
			density?: {
				/**
				 * Fog density values as light passes through air blocks.
				 * Title: Air
				 */
				air?: volumeDensityObject
				/**
				 * Fog density values as light passes through water blocks.
				 * Title: Water
				 */
				water?: volumeDensityObject
				/**
				 * Fog density values as light passes through lava blocks.
				 * Title: Lava
				 */
				lava?: volumeDensityObject
				/**
				 * Fog density values as light passes through lava blocks while the player has lava resistance.
				 * Title: Lava Resistance
				 */
				lava_resistance?: volumeDensityObject
			}
			/**
			 * The coefficient settings for the volumetric fog in different blocks.
			 * Title: Media Coefficients
			 */
			media_coefficients?: {
				/**
				 * Fog coefficient values while light passes through air.
				 * Title: Air
				 */
				air?: volumeMediaObject
				/**
				 * Fog coefficient values while light passes through water.
				 * Title: Water
				 */
				water?: volumeMediaObject
				/**
				 * Fog coefficient values while light passes through clouds.
				 * Title: Cloud
				 */
				cloud?: volumeMediaObject
			}
			/**
			 * These are used to determine the distribution of scattered light in different mediums.
			 * Title: Henyey Greenstein G
			 */
			henyey_greenstein_g?: {
				/**
				 * Used when light is passing through air.
				 * Title: Air
				 */
				air?: {
					henyey_greenstein_g?: heyney_or_keyframe
				}
				/**
				 * Used when light is passing through water.
				 * Title: Water
				 */
				water?: {
					henyey_greenstein_g?: heyney_or_keyframe
				}
			}
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A minecraft fog identifier.
 */
export type FogIdentifier = string

export interface defaultFogSettings {
	/**
	 * The distance from the player that the fog will begin to appear. 'fog_start' must be less than or equal to 'fog_end'.
	 */
	fog_start: number
	/**
	 * The distance from the player that the fog will become fully opaque. 'fog_end' must be greater than or equal to 'fog_start'.
	 */
	fog_end: number
	/**
	 * The color that the fog will take on.
	 */
	fog_color: string
	/**
	 * Determines how distance value is used. Fixed distance is measured in blocks. Dynamic distance is multiplied by the current render distance.
	 */
	render_distance_type: 'fixed' | 'render'
	/**
	 * Additional fog data which will slowly transition to the distance fog of current biome.
	 */
	transition_fog?: {
		/**
		 * Initial fog that will slowly transition into water distance fog of the biome when player goes into water.
		 * Title: Initial Fog
		 */
		init_fog: {
			/**
			 * The color that the fog will take on.
			 * Title: Fog Color
			 */
			fog_color: string
			/**
			 * The distance from the player that the fog will begin to appear. 'fog_start' must be less than or equal to 'fog_end'.
			 * Title: Fog Start
			 */
			fog_start: number
			/**
			 * The distance from the player that the fog will become fully opaque. 'fog_end' must be greater than or equal to 'fog_start'.
			 * Title: Fog End
			 */
			fog_end: number
			/**
			 * Determines how distance value is used. Fixed distance is measured in blocks. Dynamic distance is multiplied by the current render distance.
			 * Title: Render Distance Type
			 */
			render_distance_type: 'fixed' | 'render'
		}
		/**
		 * The minimum progress of fog transition.
		 * Title: Minimum Percent
		 */
		min_percent: number
		/**
		 * The time takes to reach certain progress('mid_percent') of fog transition.
		 * Title: Midpoint Seconds
		 */
		mid_seconds: number
		/**
		 * The progress of fog transition after 'mid_seconds' seconds.
		 * Title: Midpoint Percent
		 */
		mid_percent: number
		/**
		 * Total amount of time takes to complete fog transition.
		 * Title: Maximum Seconds
		 */
		max_seconds: number
	}
}

export interface volumeDensityObject {
	/**
	 * The maximum amount of opaqueness that the ground fog will take on. A value from [0.0, 1.0].
	 */
	max_density: unit_interval_or_keyframe
	/**
	 * The height in blocks that the ground fog will become it's maximum density.
	 */
	max_density_height?: height_or_keyframe
	/**
	 * The height in blocks that the ground fog will be completely transparent and begin to appear. This value needs to be at least 1 higher than `max_density_height`.
	 */
	zero_density_height?: height_or_keyframe
	/**
	 * When set to true, the density will be uniform across all heights.
	 */
	uniform?: boolean
}

export interface volumeMediaObject {
	/**
	 * Proportion of light that is absorbed (lost) per block.
	 */
	absorption?: color_or_keyframe
	/**
	 * Proportion of light that is scattered per block.
	 */
	scattering?: color_or_keyframe
}

export type heyney_or_keyframe = Record<string, unknown> | HeyneyGreenSteinG

export type unit_interval_or_keyframe = Record<string, unknown> | number

export type height_or_keyframe = Record<string, unknown> | number

export type color_or_keyframe = Record<string, unknown> | LightingColor

/**
 * Controls the distribution of scattered light.
 */
export type HeyneyGreenSteinG = number

/**
 * The color of the light emitted by the block, in RGB format or hex format.
 */
export type LightingColor = string | readonly unknown[]
