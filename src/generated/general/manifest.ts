// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: general/manifest.json
/**
 * The minecraft manifest schema.
 */
export type GeneralManifestDocument = ManifestV1Schema & ManifestV2Schema & ManifestV3Schema

/**
 * The manifest file contains all the basic information about the pack that Minecraft needs to identify it. The tables below contain all the components of the manifest, their individual properties, and what they mean.
 * Title: Manifest V1 Schema
 */
export interface ManifestV1Schema {
	/**
	 * This defines the current version of the manifest. Don't change this unless you have a good reason to
	 */
	format_version: number
	/**
	 * UNDOCUMENTED: header.
	 */
	header: {
		/**
		 * This is the name of the pack as it appears within Minecraft.
		 * Title: Name
		 */
		name: string
		/**
		 * This is a short description of the pack. It will appear in the game below the name of the pack. We recommend keeping it to 1-2 lines.
		 * Title: Description
		 */
		description?: string
		/**
		 * This is a special type of identifier that uniquely identifies this pack from any other pack. UUIDs are written in the format xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx where each x is a hexadecimal value (0-9 or a-f). We recommend using an online service to generate this and guarantee their uniqueness (just bing UUID Generator to find some)
		 * Title: UUID
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of your pack in the format [majorVersion, minorVersion, revision].
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
		/**
		 * This is the minimum version of the game that this pack was written for. This helps the game identify whether any backwards compatibility is needed for your pack. You should always use the highest version currently available when creating packs
		 * Title: Minimum Engine Version
		 */
		min_engine_version?: VersionNumbering
		/**
		 * This is the scope of the pack. This is only for resource packs
		 * Title: Pack Scope
		 */
		pack_scope?: 'global' | 'world' | 'any'
		/**
		 * UNDOCUMENTED: lock template options.
		 * Title: Lock Template Options
		 */
		lock_template_options?: boolean
		/**
		 * UNDOCUMENTED: base game version.
		 * Title: Base Game Version
		 */
		base_game_version?: VersionNumbering
	}
	/**
	 * UNDOCUMENTED: modules.
	 */
	modules?: readonly {
		/**
		 * This is the type of the module. Can be any of the following: resources, data, client_data, interface, world_template
		 * Title: Type
		 */
		type: 'resources' | 'data' | 'client_data' | 'interface' | 'world_template' | 'skin_pack'
		/**
		 * This is a short description of the module. This is not user-facing at the moment but is a good place to remind yourself why the module is defined
		 * Title: Description
		 */
		description?: string
		/**
		 * This is a unique identifier for the module in the same format as the pack's UUID in the header. This should be different from the pack's UUID, and different for every module
		 * Title: UUID
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of the module in the same format as the pack's version in the header. This can be used to further identify changes in your pack
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
	}[]
	/**
	 * These are the different features that the pack makes use of that aren't necessarily enabled by default.
	 */
	dependencies?: readonly {
		/**
		 * This is the unique identifier of the pack that this pack depends on. It needs to be the exact same UUID that the pack has defined in the header section of it's manifest file
		 * Title: UUID
		 */
		uuid?: AUUIDFormatV4
		/**
		 * This is the specific version of the pack that your pack depends on. Should match the version the other pack has in its manifest file
		 * Title: Version
		 */
		version?: VersionNumbering | SemanticVersion
	}[]
	/**
	 * These are the different features that the pack makes use of that aren't necessarily enabled by default.
	 */
	capabilities?: {
		/**
		 * Allows HTML files in the pack to be used for custom UI, and scripts in the pack to call and manipulate custom UI.
		 * Title: Experimental Custom Ui
		 */
		experimental_custom_ui?: boolean
		/**
		 * Allows the pack to add, change or replace Chemistry functionality.
		 * Title: Chemistry
		 */
		chemistry?: boolean
	}
	/**
	 * UNDOCUMENTED: metadata.
	 */
	metadata?: unknown
}

/**
 * The manifest file contains all the basic information about the pack that Minecraft needs to identify it. The tables below contain all the components of the manifest, their individual properties, and what they mean.
 * Title: Manifest V2 Schema
 */
export interface ManifestV2Schema {
	/**
	 * This defines the current version of the manifest. Don't change this unless you have a good reason to
	 */
	format_version: number
	/**
	 * These are the different features that the pack makes use of that aren't necessarily enabled by default.
	 */
	capabilities?:
		| readonly (
				| 'raytraced'
				| 'pbr'
				| 'script_eval'
				| 'editorExtension'
				| 'experimental_custom_ui'
				| 'chemistry'
		  )[]
		| {
				/**
				 * Allows the pack to add, change or replace Chemistry functionality.
				 * Title: Chemistry
				 */
				chemistry?: boolean
				/**
				 * Indicates that this pack contains extensions for editing.
				 * Title: Editor Extension
				 */
				editorExtension?: boolean
				/**
				 * Allows HTML files in the pack to be used for custom UI, and scripts in the pack to call and manipulate custom UI.
				 * Title: Experimental Custom Ui
				 */
				experimental_custom_ui?: boolean
				/**
				 * Indicates that this pack contains Raytracing Enhanced or Physical Based Materials for rendering.
				 * Title: Raytraced
				 */
				raytraced?: boolean
		  }
	/**
	 * Section containing definitions for any other packs or modules that are required in order for this manifest.json file to work.
	 */
	dependencies?: readonly (
		| {
				/**
				 * This is the unique identifier of the pack that this pack depends on. It needs to be the exact same UUID that the pack has defined in the header section of it's manifest file
				 * Title: Uuid
				 */
				uuid?: AUUIDFormatV4
				/**
				 * This is the specific version of the pack that your pack depends on. Should match the version the other pack has in its manifest file
				 * Title: Version
				 */
				version?: VersionNumbering | FormatVersion
		  }
		| {
				/**
				 * This is the name of the module that this pack depends on.
				 * Title: Module Name
				 */
				module_name?: string
				/**
				 * This is the specific version of the module that your pack depends on.
				 * Title: Version
				 */
				version?: SemanticVersion | 'beta'
		  }
	)[]
	/**
	 * Section containing information regarding the name of the pack, description, and other features that are public facing.
	 */
	header: {
		/**
		 * This option is required for any world templates. This will allow the player to use a random seed when creating a new world from your template.
		 * Title: Allow Random Seed
		 */
		allow_random_seed?: boolean
		/**
		 * This is the version of the base game your world template requires, specified as [majorVersion, minorVersion, revision]. We use this to determine what version of the base game resource and behavior packs to apply when your content is used.
		 * Title: Base Game Version
		 */
		base_game_version?: VersionNumbering
		/**
		 * This is a short description of the pack. It will appear in the game below the name of the pack. We recommend keeping it to 1-2 lines.
		 * Title: Description
		 */
		description: string
		/**
		 * This option is required for any world templates. This will lock the player from modifying the options of the world.
		 * Title: Lock Template Options
		 */
		lock_template_options?: boolean
		/**
		 * This is the minimum version of the game that this pack was written for. This is a required field for resource and behavior packs. This helps the game identify whether any backwards compatibility is needed for your pack. You should always use the highest version currently available when creating packs
		 * Title: Minimum Engine Version
		 */
		min_engine_version?: VersionNumbering
		/**
		 * This is the name of the pack as it appears within Minecraft. This is a required field.
		 * Title: Name
		 */
		name: string
		/**
		 * This is the scope of the pack. This is only for resource packs
		 * Title: Pack Scope
		 */
		pack_scope?: 'global' | 'world' | 'any'
		/**
		 * This is a special type of identifier that uniquely identifies this pack from any other pack. UUIDs are written in the format xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx where each x is a hexadecimal value (0-9 or a-f). We recommend using an online service to generate this and guarantee their uniqueness (just bing UUID Generator to find some)
		 * Title: UUID
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of your pack in the format [majorVersion, minorVersion, revision].
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
	}
	/**
	 * Section containing information regarding the type of content that is being brought in.
	 */
	modules?: readonly {
		/**
		 * This is a short description of the module. This is not user-facing at the moment but is a good place to remind yourself why the module is defined
		 * Title: Description
		 */
		description?: string
		/**
		 * This is the type of the module.
		 * Title: Type
		 */
		type:
			| 'resources'
			| 'data'
			| 'client_data'
			| 'interface'
			| 'world_template'
			| 'javascript'
			| 'script'
		/**
		 * Only present if `type` is `script`. This indicates the language in which scripts are written in the pack. The only supported value is `javascript`.
		 * Title: Language
		 */
		language?: 'javascript' | 'Javascript'
		/**
		 * This is a unique identifier for the module in the same format as the pack's UUID in the header. This should be different from the pack's UUID, and different for every module
		 * Title: Uuid
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of your pack in the format [majorVersion, minorVersion, revision]. The version number is used when importing a pack that has been imported before. The new pack will replace the old one if the version is higher, and ignored if it's the same or lower
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
		/**
		 * The entry file for the pack's scripts. Requires `type` to be set to `script`.
		 * Title: Entry
		 */
		entry?: string
	}[]
	/**
	 * Section containing the metadata about the file such as authors and licensing information.
	 */
	metadata?: {
		/**
		 * Name of the author(s) of the pack.
		 * Title: Authors
		 */
		authors?: readonly string[]
		/**
		 * A list of tools and their version that have modified this pack.
		 * Title: Generated With
		 */
		generated_with?: { readonly [key: string]: readonly SemanticVersion[] }
		/**
		 * The license of the pack.
		 * Title: License
		 */
		license?: string
		/**
		 * The type of product this pack is. This is used to determine how the pack is displayed in the store.
		 * Title: Product Type
		 */
		product_type?: '' | 'addon'
		/**
		 * The home website of your pack.
		 * Title: Url
		 */
		url?: string
	}
	/**
	 * A list of subpacks that are applied per memory tier.
	 */
	subpacks?: readonly {
		/**
		 * This represents the folder name located in "subpacks" folder. When user select this resolution Minecraft loads the content inside the folder.
		 * Title: Folder Name
		 */
		folder_name: string
		/**
		 * This is the name of the pack resolution. This lets user know what resolution they are choosing.
		 * Title: Name
		 */
		name: string
		/**
		 * This creates a requirement on the capacity of memory needed to select the resolution. Each tier increases memory requirement by 256 MB.
		 * Title: Memory Tier
		 */
		memory_tier: number
	}[]
}

/**
 * The manifest file contains all the basic information about the pack that Minecraft needs to identify it. The tables below contain all the components of the manifest, their individual properties, and what they mean.
 * Title: Manifest V3 Schema
 */
export interface ManifestV3Schema {
	/**
	 * This defines the current version of the manifest. Don't change this unless you have a good reason to
	 */
	format_version: number
	/**
	 * These are the different features that the pack makes use of that aren't necessarily enabled by default.
	 */
	capabilities?:
		| readonly (
				| 'raytraced'
				| 'pbr'
				| 'script_eval'
				| 'editorExtension'
				| 'experimental_custom_ui'
				| 'chemistry'
		  )[]
		| {
				/**
				 * Allows the pack to add, change or replace Chemistry functionality.
				 * Title: Chemistry
				 */
				chemistry?: boolean
				/**
				 * Indicates that this pack contains extensions for editing.
				 * Title: Editor Extension
				 */
				editorExtension?: boolean
				/**
				 * Allows HTML files in the pack to be used for custom UI, and scripts in the pack to call and manipulate custom UI.
				 * Title: Experimental Custom Ui
				 */
				experimental_custom_ui?: boolean
				/**
				 * Indicates that this pack contains Raytracing Enhanced or Physical Based Materials for rendering.
				 * Title: Raytraced
				 */
				raytraced?: boolean
		  }
	/**
	 * Section containing definitions for any other packs or modules that are required in order for this manifest.json file to work.
	 */
	dependencies?: readonly (
		| {
				/**
				 * This is the unique identifier of the pack that this pack depends on. It needs to be the exact same UUID that the pack has defined in the header section of it's manifest file
				 * Title: Uuid
				 */
				uuid?: AUUIDFormatV4
				/**
				 * This is the specific version of the pack that your pack depends on. Should match the version the other pack has in its manifest file
				 * Title: Version
				 */
				version?: VersionNumbering | FormatVersion | SemanticVersion
		  }
		| {
				/**
				 * This is the name of the module that this pack depends on.
				 * Title: Module Name
				 */
				module_name?: string
				/**
				 * This is the specific version of the module that your pack depends on.
				 * Title: Version
				 */
				version?: SemanticVersion | 'beta'
		  }
	)[]
	/**
	 * Section containing information regarding the name of the pack, description, and other features that are public facing.
	 */
	header: {
		/**
		 * This option is required for any world templates. This will allow the player to use a random seed when creating a new world from your template.
		 * Title: Allow Random Seed
		 */
		allow_random_seed?: boolean
		/**
		 * This is the version of the base game your world template requires, specified as [majorVersion, minorVersion, revision]. We use this to determine what version of the base game resource and behavior packs to apply when your content is used.
		 * Title: Base Game Version
		 */
		base_game_version?: VersionNumbering
		/**
		 * This is a short description of the pack. It will appear in the game below the name of the pack. We recommend keeping it to 1-2 lines.
		 * Title: Description
		 */
		description: string
		/**
		 * This option is required for any world templates. This will lock the player from modifying the options of the world.
		 * Title: Lock Template Options
		 */
		lock_template_options?: boolean
		/**
		 * This is the minimum version of the game that this pack was written for. This is a required field for resource and behavior packs. This helps the game identify whether any backwards compatibility is needed for your pack. You should always use the highest version currently available when creating packs. In version 3, currently in preview, you must use a string for version.
		 * Title: Minimum Engine Version
		 */
		min_engine_version?: SemanticVersion
		/**
		 * This is the name of the pack as it appears within Minecraft. This is a required field.
		 * Title: Name
		 */
		name: string
		/**
		 * This is the scope of the pack. This is only for resource packs
		 * Title: Pack Scope
		 */
		pack_scope?: 'global' | 'world' | 'any'
		/**
		 * This is a special type of identifier that uniquely identifies this pack from any other pack. UUIDs are written in the format xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx where each x is a hexadecimal value (0-9 or a-f). We recommend using an online service to generate this and guarantee their uniqueness (just bing UUID Generator to find some)
		 * Title: UUID
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of your pack in the format [majorVersion, minorVersion, revision].
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
	}
	/**
	 * Section containing information regarding the type of content that is being brought in.
	 */
	modules?: readonly {
		/**
		 * This is a short description of the module. This is not user-facing at the moment but is a good place to remind yourself why the module is defined
		 * Title: Description
		 */
		description?: string
		/**
		 * This is the type of the module.
		 * Title: Type
		 */
		type:
			| 'resources'
			| 'data'
			| 'client_data'
			| 'interface'
			| 'world_template'
			| 'javascript'
			| 'script'
		/**
		 * Only present if `type` is `script`. This indicates the language in which scripts are written in the pack. The only supported value is `javascript`.
		 * Title: Language
		 */
		language?: 'javascript' | 'Javascript'
		/**
		 * This is a unique identifier for the module in the same format as the pack's UUID in the header. This should be different from the pack's UUID, and different for every module
		 * Title: Uuid
		 */
		uuid: AUUIDFormatV4
		/**
		 * This is the version of your pack in the format [majorVersion, minorVersion, revision]. The version number is used when importing a pack that has been imported before. The new pack will replace the old one if the version is higher, and ignored if it's the same or lower
		 * Title: Version
		 */
		version: VersionNumbering | SemanticVersion
		/**
		 * The entry file for the pack's scripts. Requires `type` to be set to `script`.
		 * Title: Entry
		 */
		entry?: string
	}[]
	/**
	 * Section containing the metadata about the file such as authors and licensing information.
	 */
	metadata?: {
		/**
		 * Name of the author(s) of the pack.
		 * Title: Authors
		 */
		authors?: readonly string[]
		/**
		 * A list of tools and their version that have modified this pack.
		 * Title: Generated With
		 */
		generated_with?: { readonly [key: string]: readonly SemanticVersion[] }
		/**
		 * The license of the pack.
		 * Title: License
		 */
		license?: string
		/**
		 * The type of product this pack is. This is used to determine how the pack is displayed in the store.
		 * Title: Product Type
		 */
		product_type?: '' | 'addon'
		/**
		 * The home website of your pack.
		 * Title: Url
		 */
		url?: string
	}
	/**
	 * A list of subpacks that are applied per memory performance tier.
	 */
	subpacks?: readonly {
		/**
		 * This represents the folder name located in "subpacks" folder. When user select this resolution Minecraft loads the content inside the folder.
		 * Title: Folder Name
		 */
		folder_name: string
		/**
		 * This is the name of the pack resolution. This lets user know what resolution they are choosing.
		 * Title: Name
		 */
		name: string
		/**
		 * This creates a requirement on the capacity of memory needed to select the resolution. Each tier increases memory requirement by 256 MB.
		 * Title: Memory Performance Tier
		 */
		memory_performance_tier: number
	}[]
	/**
	 * UNDOCUMENTED
	 */
	settings?: readonly (
		| {
				/**
				 * UNDOCUMENTED
				 * Title: Text
				 */
				text: string
				/**
				 * UNDOCUMENTED
				 * Title: Setting Type
				 */
				type: 'label'
		  }
		| {
				/**
				 * UNDOCUMENTED
				 * Title: Default
				 */
				default: number
				/**
				 * UNDOCUMENTED
				 * Title: Max
				 */
				max: number
				/**
				 * UNDOCUMENTED
				 * Title: Min
				 */
				min: number
				/**
				 * UNDOCUMENTED
				 * Title: Name
				 */
				name: string
				/**
				 * UNDOCUMENTED
				 * Title: Step
				 */
				step: number
				/**
				 * UNDOCUMENTED
				 * Title: Text
				 */
				text: string
				/**
				 * UNDOCUMENTED
				 * Title: Setting Type
				 */
				type: 'slider'
		  }
		| {
				/**
				 * UNDOCUMENTED
				 * Title: Default
				 */
				default: boolean
				/**
				 * UNDOCUMENTED
				 * Title: Name
				 */
				name: string
				/**
				 * UNDOCUMENTED
				 * Title: Text
				 */
				text: string
				/**
				 * UNDOCUMENTED
				 * Title: Setting Type
				 */
				type: 'toggle'
		  }
		| {
				/**
				 * UNDOCUMENTED
				 * Title: Default
				 */
				default: string
				/**
				 * UNDOCUMENTED
				 * Title: Name
				 */
				name: string
				/**
				 * UNDOCUMENTED
				 * Title: Options
				 */
				options: readonly {
					/**
					 * UNDOCUMENTED
					 * Title: Name
					 */
					name: string
					/**
					 * UNDOCUMENTED
					 * Title: Text
					 */
					text: string
				}[]
				/**
				 * UNDOCUMENTED
				 * Title: Text
				 */
				text: string
				/**
				 * UNDOCUMENTED
				 * Title: Setting Type
				 */
				type: 'dropdown'
		  }
		| {
				/**
				 * UNDOCUMENTED
				 * Title: Defaults
				 */
				defaults?: string
				/**
				 * UNDOCUMENTED
				 * Title: Name
				 */
				name: string
				/**
				 * UNDOCUMENTED
				 * Title: Options
				 */
				options: readonly {
					/**
					 * UNDOCUMENTED
					 * Title: Name
					 */
					name: string
					/**
					 * UNDOCUMENTED
					 * Title: Text
					 */
					text: string
				}[]
				/**
				 * UNDOCUMENTED
				 * Title: Text
				 */
				text: string
				/**
				 * When set will display the text in the selection dropdown of the multiselect in the pack settings UI. When not set, the currently selected items will be shown instead.
				 * Title: Selection Text
				 */
				selection_text?: string
				/**
				 * UNDOCUMENTED
				 * Title: Setting Type
				 */
				type: 'multiselect'
		  }
	)[]
}

/**
 * A valid UUID v4.
 */
export type AUUIDFormatV4 = string

/**
 * A version made of 3 numbers.
 */
export type VersionNumbering = readonly unknown[]

/**
 * A semver.org compliant version number.
 */
export type SemanticVersion = string

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string
