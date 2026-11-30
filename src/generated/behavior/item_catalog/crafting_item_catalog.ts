// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/item_catalog/crafting_item_catalog.json
/**
 * Used to define the creative inventory/recipe book
 * Title: Crafting Item Catalog
 */
export interface BehaviorItemCatalogCraftingItemCatalogDocument {
	format_version: FormatVersion
	'minecraft:crafting_items_catalog': CraftingItemsCatalog
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Crafting Items Catalog
 */
export interface CraftingItemsCatalog {
	categories: readonly Category[]
}

/**
 * You can add new items to the existing categories.
 * Title: Category
 */
export interface Category {
	/**
	 * Determines which category this block/item will be placed under in the inventory and crafting table container screens.
	 */
	category_name: 'construction' | 'equipment' | 'items' | 'nature'
	/**
	 * Defines a new group which will be added to the category you specify at the end of all existing items/groups.
	 */
	groups: readonly Group[]
}

/**
 * Represents a group of items. A group can be collapsible if it is provided with a group identifier, or added a set of loose items without an icon.
 * Title: Group
 */
export interface Group {
	/**
	 * Optional field to give an icon and name to a group. Otherwise the items are added as loose items. If there are two groups with the same name within a category, they will merge.
	 */
	group_identifier?: {
		/**
		 * The item or block that represents the group.
		 * Title: Icon
		 */
		icon?: string
		/**
		 * The localization string that is display when you hover over your group name. The localization string needs to include the namespace.
		 * Title: Name
		 */
		name: string
	}
	/**
	 * List of items to be added
	 */
	items: readonly (
		| string
		| {
				/**
				 * You can optionally provide an aux value for items that use it at the end. Example: namespace:my_item:1
				 */
				name: string
		  }
	)[]
}
