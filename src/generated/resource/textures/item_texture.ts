// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/textures/item_texture.json
/**
 * UNDOCUMENTED.
 * Title: Item Texture File
 */
export interface ResourceTexturesItemTextureDocument {
	/**
	 * UNDOCUMENTED.
	 */
	resource_pack_name?: string
	/**
	 * UNDOCUMENTED.
	 */
	texture_data?: {
		readonly [key: string]: {
			textures?: texture | readonly texture[]
		}
	}
	texture_name?: 'atlas.items'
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
			 * UNDOCUMENTED.
			 * Title: Tint Color
			 */
			tint_color?: string
			/**
			 * UNDOCUMENTED.
			 * Title: Variantions
			 */
			variations?: readonly {
				/**
				 * A texture file.
				 * Title: Path
				 */
				path: string
				/**
				 * UNDOCUMENTED.
				 * Title: Weight
				 */
				weight?: number
			}[]
	  }
