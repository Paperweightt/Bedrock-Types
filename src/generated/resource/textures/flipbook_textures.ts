// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\textures\flipbook_textures.json
/**
 * The file that specifies animated textures.
 */
export type ResourceTexturesFlipbookTexturesDocument = readonly {
	/**
	 * The index of the texture array inside the definition of that shortname.
	 * Title: Atlas Index
	 */
	atlas_index?: number
	/**
	 * The shortname defined in the terrain_texture JSON file.
	 * Title: Atlas Title
	 */
	atlas_tile?: string
	/**
	 * The variant of the block's texture array inside the shortname's block variation.
	 * Title: Atlas Tile Variant
	 */
	atlas_tile_variant?: number
	/**
	 * Whether or not Minecraft should interpolate between frames.
	 * Title: Blend Frames
	 */
	blend_frames?: boolean
	/**
	 * A texture file.
	 * Title: Flipbook Texture
	 */
	flipbook_texture?: string
	/**
	 * The order in which frame indices to display. Duplicate frames are allowed.
	 * Title: Frames
	 */
	frames?: readonly number[]
	/**
	 * Sets the size of pixels.
	 * Title: Replicate
	 */
	replicate?: number
	/**
	 * The amount of ticks to wait between frames.
	 * Title: Ticks Per Frame
	 */
	ticks_per_frame?: number
}[]
