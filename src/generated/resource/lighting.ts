// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\lighting\lighting.json
export interface ResourceLightingDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:lighting_settings'?: {
		/**
		 * Contains non-component settings for the lighting settings.
		 * Title: Lighting Settings Description
		 */
		description: {
			/**
			 * The identifier for these lighting settings.
			 * Title: Identifier
			 */
			identifier: string
		}
		/**
		 * The directional lights that affect the world
		 * Title: Directional Lights
		 */
		directional_lights: {
			/**
			 * Lighting settings for orbital light sources
			 * Title: Orbital
			 */
			orbital?: {
				/**
				 * The sun directional light
				 * Title: Sun
				 */
				sun?: {
					illuminance?: Record<string, unknown> | number
					color?: Record<string, unknown> | LightingColor
				}
				/**
				 * The moon directional light
				 * Title: Moon
				 */
				moon?: {
					illuminance?: Record<string, unknown> | number
					color?: Record<string, unknown> | LightingColor
				}
				orbital_offset_degrees?: Record<string, unknown> | number
			}
			/**
			 * Lighting settings for the end flash
			 * Title: Flash
			 */
			flash?: {
				/**
				 * The peak brightness of the End flash, measured in lux (lx)
				 * Title: Illuminance
				 */
				illuminance?: number
				/**
				 * The RGB color that the End Flash contributes to direct surface lighting
				 * Title: Color
				 */
				color?: LightingColor
			}
		}
		/**
		 * UNDOCUMENTED
		 * Title: Emissive
		 */
		emissive?: {
			/**
			 * The amount of desaturation to apply to albedo color values during emissive light calculation
			 * Title: Desaturation
			 */
			desaturation?: number
		}
		/**
		 * Lighting settings for the ambient light
		 * Title: Ambient
		 */
		ambient?: {
			/**
			 * How bright the ambient light is, measured in lux (lx)
			 * Title: Illuminance
			 */
			illuminance?: number
			/**
			 * The RGB color that the ambient light contributes to direct surface lighting
			 * Title: Color
			 */
			color?: LightingColor
		}
		/**
		 * Lighting settings for the sky
		 * Title: Sky
		 */
		sky?: {
			/**
			 * Scales how much energy the sky contributes to lighting
			 * Title: Intensity
			 */
			intensity?: number
		}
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
