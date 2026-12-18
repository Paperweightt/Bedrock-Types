// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/shadows/shadows.json
/**
 * The properties of the shadows
 * Title: Shadows
 */
export interface ResourceShadowsDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:shadow_settings'?: {
		/**
		 * The type of shadows to use.
		 * Title: Shadow Style
		 */
		shadow_style: 'blocky_shadows' | 'soft_shadows'
		/**
		 * The resolution to snap shadow texels to; recommended to use the same resolution as block texture assets in the accompanying pack
		 * Title: Texel Size
		 */
		texel_size?: number
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string
