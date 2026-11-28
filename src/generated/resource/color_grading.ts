// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\color_grading\color_grading.json
/**
 * The properties of the color grading
 * Title: Color Grading
 */
export interface ResourceColorGradingDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:color_grading_settings'?: {
		/**
		 * Contains non-component settings for the color grading settings.
		 * Title: Color Grading Description
		 */
		description: {
			/**
			 * The identifier for these color grading settings.
			 * Title: Identifier
			 */
			identifier: string
		}
		/**
		 * The color grading settings
		 * Title: Color Grading
		 */
		color_grading?: {
			/**
			 * Color grading parameters for midtones, and for when highlights or shadows are not specified.
			 * Title: Midtones
			 */
			midtones?: {
				/**
				 * Describes the difference in luminance between the bright and dark pixels in an image, otherwise known as the tonal range.
				 * Title: Contrast
				 */
				contrast?: readonly number[]
				/**
				 * A multiplication factor applied to each color channel to adjust the overall luminance intensity of the image.
				 * Title: Gain
				 */
				gain?: readonly number[]
				/**
				 * An exponential factor applied to the final color after both color grading and tone mapping to adjust the overall luminance intensity of the image.
				 * Title: Gamma
				 */
				gamma?: readonly number[]
				/**
				 * An additive factor that is multiplied by the average luminance of the scene and then added to a given color channel to adjust the overall luminance intensity of the image.
				 * Title: Offset
				 */
				offset?: readonly number[]
				/**
				 * Determines the hue intensity of colors. A value of 1.0 results in no change in saturation to the original image.
				 * Title: Saturation
				 */
				saturation?: readonly number[]
			}
			/**
			 * Optional color grading parameters for highlights.
			 * Title: Highlights
			 */
			highlights?: {
				/**
				 * Whether to enable highlights
				 * Title: Enabled
				 */
				enabled?: boolean
				/**
				 * A factor multiplied by the average luminance of the scene to determine which pixels are considered highlights.
				 * Title: Highlights Min
				 */
				highlightsMin?: number
				/**
				 * Describes the difference in luminance between the bright and dark pixels in an image, otherwise known as the tonal range.
				 * Title: Contrast
				 */
				contrast?: readonly number[]
				/**
				 * A multiplication factor applied to each color channel to adjust the overall luminance intensity of the image.
				 * Title: Gain
				 */
				gain?: readonly number[]
				/**
				 * An exponential factor applied to the final color after both color grading and tone mapping to adjust the overall luminance intensity of the image.
				 * Title: Gamma
				 */
				gamma?: readonly number[]
				/**
				 * An additive factor that is multiplied by the average luminance of the scene and then added to a given color channel to adjust the overall luminance intensity of the image.
				 * Title: Offset
				 */
				offset?: readonly number[]
				/**
				 * Determines the hue intensity of colors. A value of 1.0 results in no change in saturation to the original image.
				 * Title: Saturation
				 */
				saturation?: readonly number[]
			}
			/**
			 * Optional color grading parameters for shadows.
			 * Title: Shadows
			 */
			shadows?: {
				/**
				 * Whether to enable shadows
				 * Title: Enabled
				 */
				enabled?: boolean
				/**
				 * A factor multiplied by the average luminance of the scene to determine which pixels are considered shadows.
				 * Title: Shadows Min
				 */
				shadowsMax?: number
				/**
				 * Describes the difference in luminance between the bright and dark pixels in an image, otherwise known as the tonal range.
				 * Title: Contrast
				 */
				contrast?: readonly number[]
				/**
				 * A multiplication factor applied to each color channel to adjust the overall luminance intensity of the image.
				 * Title: Gain
				 */
				gain?: readonly number[]
				/**
				 * An exponential factor applied to the final color after both color grading and tone mapping to adjust the overall luminance intensity of the image.
				 * Title: Gamma
				 */
				gamma?: readonly number[]
				/**
				 * An additive factor that is multiplied by the average luminance of the scene and then added to a given color channel to adjust the overall luminance intensity of the image.
				 * Title: Offset
				 */
				offset?: readonly number[]
				/**
				 * Determines the hue intensity of colors. A value of 1.0 results in no change in saturation to the original image.
				 * Title: Saturation
				 */
				saturation?: readonly number[]
			}
			/**
			 * Optional parameters for temperature based color grading.
			 * Title: Temperature
			 */
			temperature?: {
				/**
				 * Whether to enable temperature grading
				 * Title: Enabled
				 */
				enabled?: boolean
				/**
				 * Sets the temperature in kelvin
				 * Title: Temperature
				 */
				temperature?: number
				/**
				 * The type of temperature color grading to apply
				 * Title: Type
				 */
				type?: 'white_balance' | 'color_temperature'
			}
		}
		/**
		 * Tone mapping determines how a color is remapped from HDR-space to SDR-space for display on modern televisions and monitors.
		 * Title: Tone Mapping
		 */
		tone_mapping?: {
			/**
			 * The operator for the tone mapping
			 * Title: Operator
			 */
			operator?: 'reinhard' | 'reinhard_luma' | 'reinhard_luminance' | 'hable' | 'aces' | 'generic'
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string
