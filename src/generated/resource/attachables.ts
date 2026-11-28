// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\attachables\attachables.json
export type ResourceAttachablesDocument = ActorAnimation180 &
	ActorAnimation1100 &
	ActorAnimation1100 & {
		format_version?: FormatVersion
	}

/**
 * UNDOCUMENTED.
 * Title: Actor Animation 1.8.0
 */
export interface ActorAnimation180 {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: string
	/**
	 * The attachables definition for 1.8.0
	 */
	'minecraft:attachable': {
		/**
		 * UNDOCUMENTED: description.
		 * Title: Description
		 */
		description: {
			/**
			 * The connecting of animations in animations controllers with the actuall animations, names should corosponds.
			 * Title: Animations
			 */
			animations?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: animation controllers.
			 * Title: Animation Controllers
			 */
			animation_controllers?: readonly { readonly [key: string]: string }[]
			/**
			 * UNDOCUMENTED: enable attachables.
			 * Title: Enable Attachables
			 */
			enable_attachables?: boolean
			/**
			 * UNDOCUMENTED: geometry.
			 * Title: Geometry
			 */
			geometry: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: identifier.
			 * Title: Identifier
			 */
			identifier: ItemIdentifier
			/**
			 * UNDOCUMENTED.
			 * Title: Item
			 */
			item?: { readonly [key: string]: string }
			/**
			 * Title: Materials
			 */
			materials?: { readonly [key: string]: Material }
			/**
			 * UNDOCUMENTED: Minimum engine version.
			 * Title: Minimum Engine Version
			 */
			min_engine_version?: string
			/**
			 * UNDOCUMENTED: particle effects.
			 * Title: Particle Effects
			 */
			particle_effects?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: particle emitters.
			 * Title: Particle Emitters
			 */
			particle_emitters?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: render controllers.
			 * Title: Render Controllers
			 */
			render_controllers?: readonly string[]
			/**
			 * UNDOCUMENTED: sound effects.
			 * Title: Sound Effects
			 */
			sound_effects?: readonly string[]
			/**
			 * UNDOCUMENTED: spawn egg.
			 * Title: Spawn Egg
			 */
			spawn_egg?: {
				/**
				 * UNDOCUMENTED: base colour.
				 * Title: Base Colour
				 */
				base_colour?: string
				/**
				 * UNDOCUMENTED: overlay color.
				 * Title: Overlay Color
				 */
				overlay_color?: string
				/**
				 * UNDOCUMENTED: texture.
				 * Title: Texture
				 */
				texture?: string
				/**
				 * UNDOCUMENTED: texture index.
				 * Title: Texture Index
				 */
				texture_index?: number
			}
			/**
			 * UNDOCUMENTED: scripts.
			 * Title: Scripts
			 */
			scripts?: {
				/**
				 * UNDOCUMENTED: pre aninamtion.
				 * Title: Pre Animation
				 */
				pre_animation?: readonly MolangNumber[]
				/**
				 * UNDOCUMENTED: scale.
				 * Title: Scale
				 */
				scale?: string
				/**
				 * UNDOCUMENTED: animate.
				 * Title: Animate
				 */
				animate?: readonly (string | { readonly [key: string]: string })[]
				parent_setup?: MolangNumber
			}
			/**
			 * UNDOCUMENTED: textures.
			 * Title: Textures
			 */
			textures?: { readonly [key: string]: string }
		}
	}
}

/**
 * UNDOCUMENTED.
 * Title: Actor Animation 1.10.0
 */
export interface ActorAnimation1100 {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: string
	/**
	 * The attachables definition.
	 */
	'minecraft:attachable': {
		/**
		 * UNDOCUMENTED: description.
		 * Title: Description
		 */
		description: {
			/**
			 * The collection of animations references.
			 * Title: Animations
			 */
			animations?: { readonly [key: string]: string }
			/**
			 * The specification of animation controllers.
			 * Title: Animation Controllers
			 */
			animation_controllers?: readonly unknown[]
			/**
			 * UNDOCUMENTED: enable attachables.
			 * Title: Enable Attachables
			 */
			enable_attachables?: boolean
			/**
			 * The geometry specification.
			 * Title: Geometry
			 */
			geometry?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: identifier.
			 * Title: Identifier
			 */
			identifier: ItemIdentifier
			/**
			 * UNDOCUMENTED.
			 * Title: Item
			 */
			item?: { readonly [key: string]: string }
			/**
			 * A collection of material references.
			 * Title: Materials
			 */
			materials?: { readonly [key: string]: Material }
			/**
			 * The minimum engine needed to use this.
			 * Title: Minimum Engine Version
			 */
			min_engine_version?: string
			/**
			 * A collection of particle effect references.
			 * Title: Particle Effects
			 */
			particle_effects?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: particle emitters.
			 * Title: Particle Emitters
			 */
			particle_emitters?: { readonly [key: string]: string }
			/**
			 * UNDOCUMENTED: render controllers.
			 * Title: Render Controllers
			 */
			render_controllers?: readonly string[]
			/**
			 * UNDOCUMENTED: scripts.
			 * Title: Scripts
			 */
			scripts?: {
				/**
				 * UNDOCUMENTED: animate.
				 * Title: Animate
				 */
				animate?: readonly (string | { readonly [key: string]: string })[]
				/**
				 * UNDOCUMENTED: initialize.
				 * Title: Initialize
				 */
				initialize?: readonly MolangNumber[]
				/**
				 * UNDOCUMENTED: pre aninamtion.
				 * Title: Pre Animation
				 */
				pre_animation?: readonly MolangNumber[]
				/**
				 * UNDOCUMENTED: parent setup.
				 * Title: Parent Setup
				 */
				parent_setup?: MolangNumber
				/**
				 * UNDOCUMENTED: scale.
				 * Title: Scale
				 */
				scale?: MolangNumber
			}
			/**
			 * UNDOCUMENTED: sound effects.
			 * Title: Sound Effects
			 */
			sound_effects?: readonly string[]
			/**
			 * UNDOCUMENTED: spawn egg.
			 * Title: Spawn Egg
			 */
			spawn_egg?: {
				/**
				 * UNDOCUMENTED: base colour.
				 * Title: Base Colour
				 */
				base_colour?: string
				/**
				 * UNDOCUMENTED: overlay color.
				 * Title: Overlay Color
				 */
				overlay_color?: string
				/**
				 * UNDOCUMENTED: texture.
				 * Title: Texture
				 */
				texture?: string
				/**
				 * UNDOCUMENTED: texture index.
				 * Title: Texture Index
				 */
				texture_index?: number
			}
			/**
			 * UNDOCUMENTED: textures.
			 * Title: Textures
			 */
			textures?: { readonly [key: string]: string }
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

/**
 * Entity or attachable material
 */
export type Material = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number
