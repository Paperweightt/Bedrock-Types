// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/textures/terrain_texture.json
/**
 * An collection of texture definitions.
 * Title: Terrain Texture File
 */
export interface ResourceTexturesTerrainTextureDocument {
	/**
	 * Sets the number of mipmap levels for reducing texture quality at varying distances. More mipmap levels means reduced texture quality at farther distances.
	 */
	num_mip_levels?: number
	/**
	 * Adds buffer space to prevent textures from bleeding into each other.
	 */
	padding?: number
	/**
	 * The name of your resource pack, which should match the name in this pack's manifest.
	 */
	resource_pack_name?: string
	/**
	 * A JSON object with shortnames and texture data.
	 */
	texture_data?: {
		readonly [key: string]: {
			textures?: texture | readonly texture[]
		}
	}
	texture_name?: 'atlas.terrain'
}

export type texture =
	| string
	| {
			/**
			 * The color to apply to the texture.
			 * Title: Overlay Color
			 */
			overlay_color?: unknown
			/**
			 * A texture file.
			 * Title: Path
			 */
			path?: string
			/**
			 * The tint color to be applied to the texture.
			 * Title: Tint Color
			 */
			tint_color?: string
			/**
			 * The possible variations to use for this texture.
			 * Title: Variantions
			 */
			variations?: readonly {
				/**
				 * A texture file.
				 * Title: Path
				 */
				path: string
				/**
				 * The weight of the texture.
				 * Title: Weight
				 */
				weight?: number
			}[]
	  }
