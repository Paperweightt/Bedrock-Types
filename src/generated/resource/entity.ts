// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/entity/entity.json
export type ResourceEntityDocument = ActorEntity180 | ActorEntity1100

/**
 * A client side entity definition.
 * Title: Actor Entity 1.8.0
 */
export interface ActorEntity180 {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: '1.8.0'
	/**
	 * The entity description for clientside rendering, animations and models.
	 */
	'minecraft:client_entity': {
		/**
		 * The entity description for clientside rendering, animations and models.
		 * Title: Description
		 */
		description: {
			/**
			 * These names are used by the animation controller JSON. Players can reference animations from the vanilla Minecraft Resource Pack or create their own. Custom animations should be in the animation folder at the root of the Resource Pack.
			 * Title: Animations
			 */
			animations?: { readonly [key: string]: string }
			/**
			 * A reference to an animation controller.
			 * Title: Animation Controllers
			 */
			animation_controllers?: readonly { readonly [key: string]: string }[]
			/**
			 * UNDOCUMENTED: enable attachables.
			 * Title: Enable Attachables
			 */
			enable_attachables?: boolean
			/**
			 * The reference to defined geometries in `<resource pack>/models/'.
			 * Title: Geometry
			 */
			geometry?: { readonly [key: string]: string }
			/**
			 * Hides or shows the possible armor.
			 * Title: Hide Armor
			 */
			hide_armor?: boolean
			/**
			 * This determines if the item held by an entity should render fully lit up (if true), or depending on surrounding lighting.
			 * Title: Held Item Ignores Lighting
			 */
			held_item_ignores_lighting?: boolean
			/**
			 * The entity indentifier.
			 * Title: Identifier
			 */
			identifier: EntityIdentifier
			/**
			 * A collection of material definitions.
			 * Title: Materials
			 */
			materials?: { readonly [key: string]: Material }
			/**
			 * The minimum engine version to be used.
			 * Title: Minimum Engine Version
			 */
			min_engine_version?: string
			/**
			 * Keys are required and need to be unique from all other keys in the animation controllers. Players can reference particles from the vanilla Minecraft Resource Pack or create their own. Custom particles should be in the particle folder at the root of the Resource Pack.
			 * Title: Particle Effects
			 */
			particle_effects?: { readonly [key: string]: string }
			/**
			 * A collection of particle emitters definitions.
			 * Title: Particle Emitters
			 */
			particle_emitters?: { readonly [key: string]: string }
			/**
			 * Players can reference Render Controllers from the vanilla Minecraft Resource Pack or create their own. Custom Render Controllers should be in the textures folder at the root of the Resource Pack.
			 * Title: Render Controllers
			 */
			render_controllers?: readonly (string | { readonly [key: string]: string })[]
			/**
			 * The place where variables, and animations / controller to be run is specified.
			 * Title: Scripts
			 */
			scripts?: {
				/**
				 * Client side scripts that are evaluated immediately before animations are processed.
				 * Title: Pre Animation
				 */
				pre_animation?: readonly Molang[]
				/**
				 * UNDOCUMENTED: parent setup.
				 * Title: Parent Setup
				 */
				parent_setup?: MolangNumber
				/**
				 * Scale sets the scale of the mob's geometry.
				 * Title: Scale
				 */
				scale?: MolangNumber
				/**
				 * Title: Scale X
				 */
				scalex?: MolangNumber
				/**
				 * Title: Scale Y
				 */
				scaley?: MolangNumber
				/**
				 * Title: Scale Z
				 */
				scalez?: MolangNumber
			}
			/**
			 * A collection of sound effect definition.
			 * Title: Sound Effects
			 */
			sound_effects?: { readonly [key: string]: string }
			/**
			 * The definition of how the spawn_egg icon looks like.
			 * Title: Spawn Egg
			 */
			spawn_egg?: {
				/**
				 * The basic color of the egg.
				 * Title: Base Color
				 */
				base_color?: string
				/**
				 * The colors of the dots on the egg.
				 * Title: Overlay Color
				 */
				overlay_color?: string
				/**
				 * The texture reference in item_texture.json
				 * Title: Texture
				 */
				texture?: string
				/**
				 * The index of the texture.
				 * Title: Texture Index
				 */
				texture_index?: number
			}
			/**
			 * A collection of references to textures in the resourcepack.
			 * Title: Textures
			 */
			textures?: { readonly [key: string]: string }
		}
	}
}

/**
 * A client side entity definition.
 * Title: Actor Entity 1.10.0
 */
export interface ActorEntity1100 {
	format_version: FormatVersion
	/**
	 * The entity description for clientside rendering, animations and models.
	 */
	'minecraft:client_entity': {
		/**
		 * The entity description for clientside rendering, animations and models.
		 * Title: Description
		 */
		description: {
			/**
			 * These names are used by the animation controller JSON. Players can reference animations from the vanilla Minecraft Resource Pack or create their own. Custom animations should be in the animation folder at the root of the Resource Pack.
			 * Title: Animations
			 */
			animations?: { readonly [key: string]: string }
			/**
			 * Whether or not attachables are enaboled.
			 * Title: Enable Attachables
			 */
			enable_attachables?: boolean
			/**
			 * The reference to defined geometries in `<resource pack>/models/'.
			 * Title: Geometry
			 */
			geometry?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED.
			 * Title: Queryable Geometry
			 */
			queryable_geometry?: string
			/**
			 * Hides or shows the possible armor.
			 * Title: Hide Armor
			 */
			hide_armor?: boolean
			/**
			 * This determines if the item held by an entity should render fully lit up (if true), or depending on surrounding lighting.
			 * Title: Held Item Ignores Lighting
			 */
			held_item_ignores_lighting?: boolean
			/**
			 * Allows items held by mobs to be scaled by a factor greater than zero
			 * Title: Held Item Scale
			 */
			held_item_scale?: number
			/**
			 * The entity indentifier.
			 * Title: Identifier
			 */
			identifier: EntityIdentifier
			/**
			 * A collection of material definitions.
			 * Title: Materials
			 */
			materials?: { readonly [key: string]: Material }
			/**
			 * The minimum engine version to be used.
			 * Title: Minimum Engine Version
			 */
			min_engine_version?: string
			/**
			 * A collection of particle definitions.
			 * Title: Particle Effects
			 */
			particle_effects?: { readonly [key: string]: string }
			/**
			 * A collection of particle emitters definitions.
			 * Title: Particle Emitters
			 */
			particle_emitters?: { readonly [key: string]: string }
			/**
			 * A collection of Render controller definitions.
			 * Title: Render Controllers
			 */
			render_controllers?: readonly (string | { readonly [key: string]: string })[]
			/**
			 * The place where variables, and animations / controller to be run is specified.
			 * Title: Scripts
			 */
			scripts?: {
				/**
				 * The array of items to animate.
				 * Title: Animate
				 */
				animate?: readonly (string | { readonly [key: string]: string | number })[]
				/**
				 * Clientside molang variables that are to be evaluated during the creation of the entity.
				 * Title: Initialize
				 */
				initialize?: readonly Molang[]
				/**
				 * Clientside molang variables that are to be evaluated during the animation.
				 * Title: Pre Animation
				 */
				pre_animation?: readonly Molang[]
				/**
				 * Hides held items when it evaluates to a non-zero value
				 * Title: Hide Held Items
				 */
				hide_held_items?: MolangBoolean
				/**
				 * UNDOCUMENTED: parent setup.
				 * Title: Parent Setup
				 */
				parent_setup?: MolangNumber
				/**
				 * Scale sets the scale of the mob's geometry.
				 * Title: Scale
				 */
				scale?: MolangNumber
				/**
				 * Title: Scale X
				 */
				scalex?: MolangNumber
				/**
				 * Title: Scale Y
				 */
				scaley?: MolangNumber
				/**
				 * Title: Scale Z
				 */
				scalez?: MolangNumber
				/**
				 * Bones and effects will still be updated if the entity is off screen if this expression returns anything other than 0.0.
				 * Title: Should Update Bones And Effects Offscreen
				 */
				should_update_bones_and_effects_offscreen?: boolean | Molang
				/**
				 * Effects will still be updated if the entity is off screen if this expression or `should_update_bones_and_effects_offscreen` returns anything other than 0.0.
				 * Title: Should Update Effects Offscreen
				 */
				should_update_effects_offscreen?: boolean | Molang
				/**
				 *  A list of variables that need certain settings applied to them. Currently, for the client, only `public` is supported.
				 * Title: Variables
				 */
				variables?: { readonly [key: string]: 'public' }
			}
			/**
			 * A collection of sound effect definition.
			 * Title: Sound Effects
			 */
			sound_effects?: { readonly [key: string]: string }
			/**
			 * The definition of how the spawn_egg icon looks like.
			 * Title: Spawn Egg
			 */
			spawn_egg?: {
				/**
				 * The basic color of the egg.
				 * Title: Base Color
				 */
				base_color?: string
				/**
				 * The colors of the dots on the egg.
				 * Title: Overlay Color
				 */
				overlay_color?: string
				/**
				 * The texture reference in item_texture.json
				 * Title: Texture
				 */
				texture?: string
				/**
				 * The index of the texture.
				 * Title: Texture Index
				 */
				texture_index?: number
			}
			/**
			 * A collection of references to textures in the resourcepack.
			 * Title: Textures
			 */
			textures?: { readonly [key: string]: string }
		}
	}
}

/**
 * A minecraft entity identifier.
 */
export type EntityIdentifier = string

/**
 * Entity or attachable material
 */
export type Material = string

/**
 * Molang definition.
 */
export type Molang = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The minecraft molang definition that results in a boolean.
 */
export type MolangBoolean = string | boolean
