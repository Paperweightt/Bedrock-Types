// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/render_controllers/render_controllers.json
/**
 * A collection of render controllers to apply.
 * Title: Render Controllers
 */
export interface ResourceRenderControllersDocument {
	format_version?: FormatVersion
	/**
	 * The collection of render controllers, each property is the identifier of a render controller.
	 */
	render_controllers?: {
		readonly [key: string]: {
			/**
			 * A collection of definition of arrays.
			 * Title: Arrays
			 */
			arrays?: {
				/**
				 * A collection of Geometry array.
				 * Title: Geometries
				 */
				geometries?: { readonly [key: string]: readonly string[] }
				/**
				 * A collection of materials array.
				 * Title: Materials
				 */
				materials?: { readonly [key: string]: readonly string[] }
				/**
				 * A collection of texture array.
				 * Title: Textures
				 */
				textures?: { readonly [key: string]: readonly string[] }
			}
			/**
			 * The color to apply.
			 * Title: Color
			 */
			color?: {
				/**
				 * The value of red, between 0 and 1.
				 * Title: R
				 */
				r?: color
				/**
				 * The value of green, between 0 and 1.
				 * Title: G
				 */
				g?: color
				/**
				 * The value of blue, between 0 and 1.
				 * Title: B
				 */
				b?: color
				/**
				 * The value of alpha, between 0 and 1.
				 * Title: A
				 */
				a?: color
			}
			/**
			 * Whenever or not to apply enviroment lighting to this object.
			 * Title: Filter Lighting
			 */
			filter_lighting?: boolean
			/**
			 * The model data to use.
			 * Title: Geometry
			 */
			geometry: Molang
			/**
			 * Whenever or not to apply enviroment lighting to this object.
			 * Title: Ignore Lighting
			 */
			ignore_lighting?: boolean
			/**
			 * The color to overlay on the entity when hurt.
			 * Title: Is Hurt Color
			 */
			is_hurt_color?: {
				/**
				 * The value of red, between 0 and 1.
				 * Title: R
				 */
				r?: color
				/**
				 * The value of green, between 0 and 1.
				 * Title: G
				 */
				g?: color
				/**
				 * The value of blue, between 0 and 1.
				 * Title: B
				 */
				b?: color
				/**
				 * The value of alpha, between 0 and 1.
				 * Title: A
				 */
				a?: color
			}
			/**
			 * The amount of light that blends into what is being rendered, lower values gives darker rendering, (1 = 100%).
			 * Title: Light Color Multiplier
			 */
			light_color_multiplier?: MolangNumber
			/**
			 * The specification where to apply materials to.
			 * Title: Materials
			 */
			materials: readonly { readonly [key: string]: string }[]
			/**
			 * The color that will be overlayed when the object is on fire.
			 * Title: On Fire Color
			 */
			on_fire_color?: {
				/**
				 * The value of red, must result in a float between 0 and 1.
				 * Title: R
				 */
				r?: color
				/**
				 * The value of green, must result in a float between 0 and 1.
				 * Title: G
				 */
				g?: color
				/**
				 * The value of blue, must result in a float between 0 and 1.
				 * Title: B
				 */
				b?: color
				/**
				 * The value of alpha, must result in a float between 0 and 1.
				 * Title: A
				 */
				a?: color
			}
			/**
			 * The color to put over the object.
			 * Title: Overlay Color
			 */
			overlay_color?: {
				/**
				 * The value of red, between 0 and 1.
				 * Title: R
				 */
				r?: color
				/**
				 * The value of green, between 0 and 1.
				 * Title: G
				 */
				g?: color
				/**
				 * The value of blue, between 0 and 1.
				 * Title: B
				 */
				b?: color
				/**
				 * The value of alpha, between 0 and 1.
				 * Title: A
				 */
				a?: color
			}
			/**
			 * Determines what part of the object to show or hide.
			 * Title: Part Visibility
			 */
			part_visibility?: readonly { readonly [key: string]: string | boolean | number }[]
			/**
			 * Whenever or not to rebuild the animation matrices.
			 * Title: Rebuild Animation Matrices
			 */
			rebuild_animation_matrices?: boolean
			/**
			 * The texture to apply, multiple texture can be used as to create an overlay effect, a specific material is required though.
			 * Title: Textures
			 */
			textures?: readonly Molang[]
			/**
			 * The UV animation to apply to the render texture.
			 * Title: Uv Anim
			 */
			uv_anim?: {
				/**
				 * The offset to apply the UV, this will cause the texture on the object to shift by said amount, can be molang. The value for how much to offset is usually specified between 0 and 1
				 * Title: Offset
				 */
				offset: [MolangNumber, MolangNumber]
				/**
				 * The scale to apply to the texture, this will cause texture to seem to grow and shrink if done per frame.
				 * Title: Scale
				 */
				scale: [MolangNumber, MolangNumber]
			}
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

export type color = number | string

/**
 * Molang definition.
 */
export type Molang = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number
