// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/textures/ui_texture_definition.json
/**
 * The file that specifies either 9slice texture or Aseprite flipbook.
 */
export type ResourceTexturesUiTextureDefinitionDocument = _9SliceTextureFile | AsepriteFlipbookFile

/**
 * The file that specifies 9Slice textures.
 * Title: 9Slice Texture File
 */
export interface _9SliceTextureFile {
	nineslice_size?: number | [number, number, number, number]
	/**
	 * Width and height of the texture (in this exact order).
	 */
	base_size?: [number, number]
}

/**
 * The file that specifies Aseprite/libresprite flipbook animation.
 * Title: Aseprite Flipbook File
 */
export interface AsepriteFlipbookFile {
	/**
	 * The meta data of the flipbook.
	 */
	meta: {
		/**
		 * The size of the flipbook sprite sheet.
		 * Title: Size
		 */
		size: {
			/**
			 * The width of the sprite sheet.
			 * Title: Width
			 */
			w: number
			/**
			 * The height of the sprite sheet.
			 * Title: Height
			 */
			h: number
		}
		/**
		 * The path to the sprite sheet. The value is required, but not used.
		 * Title: Image
		 */
		image: string
	}
	/**
	 * The frames of the flipbook.
	 */
	frames: readonly {
		/**
		 * The duration of the frame in milliseconds.
		 * Title: Duration
		 */
		duration: number
		/**
		 * The position of the frame in the sprite sheet (UV).
		 * Title: Frame
		 */
		frame: {
			/**
			 * The x position of the frame in the sprite sheet.
			 * Title: X
			 */
			x: number
			/**
			 * The y position of the frame in the sprite sheet.
			 * Title: Y
			 */
			y: number
		}
	}[]
}
