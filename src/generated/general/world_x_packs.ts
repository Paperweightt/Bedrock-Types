// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: general\world_x_packs.json
/**
 * UNDOCUMENTED.
 */
export type GeneralWorldXPacksDocument = readonly {
	/**
	 * The UUID of the pack to include.
	 * Title: Pack Id
	 */
	pack_id?: AUUIDFormatV4
	/**
	 * The version of the pack.
	 * Title: Version
	 */
	version?: VersionNumbering
}[]

/**
 * A valid UUID v4.
 */
export type AUUIDFormatV4 = string

/**
 * A version made of 3 numbers.
 */
export type VersionNumbering = readonly unknown[]
