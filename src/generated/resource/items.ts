// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/items/items.json
export type ResourceItemsDocument = Item &
	Item & {
		format_version?: FormatVersion
	}

/**
 * Minecraft items 1.10.0
 * Title: Item
 */
export interface Item {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: string
	/**
	 * A resource pack definition of an item.
	 */
	'minecraft:item': {
		/**
		 * The description of an item.
		 * Title: Description
		 */
		description: {
			/**
			 * The item identifier.
			 * Title: Identifier
			 */
			identifier: ItemIdentifier
			/**
			 * The category this item belongs in.
			 * Title: Category
			 */
			category?: string
		}
		/**
		 * The components that describe this item.
		 * Title: Components
		 */
		components: {
			/**
			 * The texture defined in `textures/item_texture.json`
			 * Title: Icon
			 */
			'minecraft:icon'?: string
			/**
			 * The render offset used for the item.
			 * Title: Render Offsets
			 */
			'minecraft:render_offsets'?: 'apple'
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A minecraft item identifier.
 */
export type ItemIdentifier = string
