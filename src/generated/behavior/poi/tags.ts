// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/poi/tags.json
/**
 * Defines a point of interest tag and its place in the tag hierarchy.
 * Title: Point Of Interest Tag
 */
export interface BehaviorPoiTagsDocument {
	format_version: FormatVersion
	'minecraft:poi_tag': {
		/**
		 * Title: Description
		 */
		description: {
			identifier: Identifier
		}
		/**
		 * Broader tags that this tag inherits.
		 * Title: Parents
		 */
		parents?: readonly Identifier[]
		/**
		 * More specific tags that inherit this tag.
		 * Title: Children
		 */
		children?: readonly Identifier[]
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A namespaced identifier for a point of interest, tag or block.
 */
export type Identifier = string
