// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\textures\texture_set.json
export interface ResourceTexturesTextureSetDocument {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: '1.16.100' | '1.21.30'
	/**
	 * Texture Sets are used to define multiple PBR layers for a texture resource.
	 */
	'minecraft:texture_set': {
		color: Color
		heightmap?: Heightmap
		metalness_emissive_roughness?: MetalnessEmissiveRoughness
		metalness_emissive_roughness_subsurface?: MetalnessEmissiveRoughnessSubsurface
		normal?: NormalMap
	}
}

/**
 * This is an RGB 3-channel image (defaults to uniform alpha of 1.0), or an RGBA 4-channel image, or a 4 value array for a uniform color with alpha.
 */
export type Color = file_name | rgba

/**
 * 1-channel layer image or a single value in this JSON file for a uniform heightmap. This layer and the "normal" layer should not both be defined at the same time.
 */
export type Heightmap = file_name | number

/**
 * This is a 3-channel image (or 4-channel where the 4th channel is ignored) or a 3-value array for a uniform MER. RGB images map Red to Metalness, Green to Emissive, and Blue to Roughness.
 */
export type MetalnessEmissiveRoughness = file_name | rgb

/**
 * This is a 4-channel image or a 4-value array for a uniform MERS. RGBA images map Red to Metalness, Green to Emissive, Blue to Roughness and Alpha to Subsurface.
 */
export type MetalnessEmissiveRoughnessSubsurface = file_name | rgba

/**
 * This is a 3-channel normal map image (or 4-channel where the 4th channel is ignored). This layer and the "heightmap" layer should not both be defined at the same time.
 */
export type NormalMap = file_name

export type file_name = string

export type rgba = string | [number, number, number, number]

export type rgb = string | [number, number, number]
