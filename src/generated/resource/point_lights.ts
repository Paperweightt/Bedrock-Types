// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/point_lights/point_lights.json
export interface ResourcePointLightsDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:point_light_settings'?: {
		/**
		 *  List of key-value pairs where the key is a namespace-qualified block name and the value is a color
		 * Title: Colors
		 */
		colors: Record<string, unknown>
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string
