// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/pbr/pbr.json
export interface ResourcePbrDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:pbr_fallback_settings'?: {
		/**
		 * UNDOCUMENTED
		 * Title: Blocks
		 */
		blocks?: {
			/**
			 * The default MERS value to use for blocks when not defined via textureset
			 * Title: Global Metalness Emissive Roughness Subsurface
			 */
			global_metalness_emissive_roughness_subsurface?: rgbaOrHex
		}
		/**
		 * UNDOCUMENTED
		 * Title: Actors
		 */
		actors?: {
			/**
			 * The default MERS value to use for actors/mobs when not defined via textureset
			 * Title: Global Metalness Emissive Roughness Subsurface
			 */
			global_metalness_emissive_roughness_subsurface?: rgbaOrHex
		}
		/**
		 * UNDOCUMENTED
		 * Title: Particles
		 */
		particles?: {
			/**
			 * The default MERS value to use for particles when not defined via textureset
			 * Title: Global Metalness Emissive Roughness Subsurface
			 */
			global_metalness_emissive_roughness_subsurface?: rgbaOrHex
		}
		/**
		 * UNDOCUMENTED
		 * Title: Items
		 */
		items?: {
			/**
			 * The default MERS value to use for items when not defined via textureset
			 * Title: Global Metalness Emissive Roughness Subsurface
			 */
			global_metalness_emissive_roughness_subsurface?: rgbaOrHex
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

export type rgbaOrHex = readonly unknown[] | string
