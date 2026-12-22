// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/models/entity/model_entity.json
export type ResourceModelsEntityModelEntityDocument =
	| Geometry1210
	| ModelSchemaFor180
	| Geometry1160

/**
 * The minecraft resourcepack model schema for 1.21.0
 * Title: Geometry 1.21.0
 */
export interface Geometry1210 {
	/**
	 * UNDOCUMENTED.
	 */
	debug?: boolean
	format_version: FormatVersion
	/**
	 * The collection of geometries.
	 */
	'minecraft:geometry': readonly {
		/**
		 * The descriptions of the geometry.
		 * Title: Description
		 */
		description: {
			/**
			 * Entity definition and Client Block definition files refer to this geometry via this identifier.
			 * Title: Identifier
			 */
			identifier: string
			/**
			 * Assumed width in texels of the texture that will be bound to this geometry.
			 * Title: Texture Width
			 */
			texture_width?: number
			/**
			 * Assumed height in texels of the texture that will be bound to this geometry.
			 * Title: Texture Height
			 */
			texture_height?: number
			/**
			 * Offset of the visibility bounding box from the entity location point (in model space units).
			 * Title: Visible Bounds Offset
			 */
			visible_bounds_offset?: [number, number, number]
			/**
			 * Width of the visibility bounding box (in model space units).
			 * Title: Visible Bounds Width
			 */
			visible_bounds_width?: number
			/**
			 * Height of the visible bounding box (in model space units).
			 * Title: Visible Bounds Height
			 */
			visible_bounds_height?: number
		}
		/**
		 * Bones define the `skeleton` of the mob: the parts that can be animated, and to which geometry and other bones are attached.
		 * Title: Bones
		 */
		bones?: readonly {
			/**
			 * useful for items. A molang expression specifying the bone name of the parent skeletal hierarchy that this bone should use as the root transform. Without this field it will look for a bone in the parent entity with the same name as this bone. If both are missing, it will assume a local skeletal hierarchy (via the `parent` field). If that is also missing, it will attach to the owning entity's root transform.
			 * Title: Binding
			 */
			binding?: Molang
			/**
			 * This is the list of cubes associated with this bone.
			 * Title: Cubes
			 */
			cubes?: readonly {
				/**
				 * Grow this box by this additive amount in all directions (in model space units), this field overrides the bone's inflate field for this cube only.
				 */
				inflate?: number
				/**
				 * Mirrors this cube about the unrotated x axis (effectively flipping the east / west faces), overriding the bone's `mirror` setting for this cube.
				 */
				mirror?: boolean
				origin?: [number, number, number]
				/**
				 * If this field is specified, rotation of this cube occurs around this point, otherwise its rotation is around the center of the box. Note that in 1.12 this is flipped upside-down, but is fixed in 1.14.
				 * Title: Pivot
				 */
				pivot?: readonly unknown[]
				/**
				 * UNDOCUMENTED.
				 * Title: Reset
				 */
				reset?: boolean
				/**
				 * Title: Rotation
				 */
				rotation?: [number, number, number]
				/**
				 * The cube extends this amount relative to its origin (in model space units).
				 * Title: Size
				 */
				size?: readonly unknown[]
				/**
				 * This is an alternate per-face uv mapping which specifies each face of the cube. Omitting a face will cause that face to not get drawn.
				 * Title: Uv
				 */
				uv?:
					| {
							/**
							 * Specifies the UV's for the face that stretches along the x and y axes, and faces the -z axis.
							 * Title: North
							 */
							north?: A_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and y axes, and faces the z axis.
							 * Title: South
							 */
							south?: A_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the z and y axes, and faces the x axis.
							 * Title: East
							 */
							east?: A_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the z and y axes, and faces the -x axis.
							 * Title: West
							 */
							west?: A_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and z axes, and faces the y axis.
							 * Title: Up
							 */
							up?: A_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and z axes, and faces the -y axis.
							 * Title: Down
							 */
							down?: A_direction_uv
					  }
					| readonly unknown[]
			}[]
			debug?: boolean
			/**
			 * Grow this box by this additive amount in all directions (in model space units).
			 */
			inflate?: number
			/**
			 * This is a list of locators associated with this bone. A locator is a point in model space that tracks a particular bone as the bone animates (by maintaining it's relationship to the bone through the animation).
			 */
			locators?: {
				readonly [key: string]:
					| {
							/**
							 * Position of the locator in model space.
							 */
							offset: [number, number, number]
							/**
							 * Rotation of the locator in model space.
							 */
							rotation: [number, number, number]
							/**
							 * Discard scale inherited from parent bone.
							 */
							ignore_inherited_scale?: boolean
					  }
					| [number, number, number]
			}
			/**
			 * Mirrors the UV's of the unrotated cubes along the x axis, also causes the east/west faces to get flipped.
			 * Title: Mirror
			 */
			mirror?: boolean
			/**
			 * Animation files refer to this bone via this identifier.
			 * Title: Name
			 */
			name: string
			/**
			 * Bone that this bone is relative to. If the parent bone moves, this bone will move along with it.
			 * Title: Parent
			 */
			parent?: string
			/**
			 * The bone pivots around this point (in model space units).
			 * Title: Pivot
			 */
			pivot?: readonly unknown[]
			/**
			 * A triangle or quad mesh object. Can be used in conjunction with cubes and texture geometry.
			 */
			poly_mesh?: {
				/**
				 * If true, UVs are assumed to be [0-1]. If false, UVs are assumed to be [0-texture_width] and [0-texture_height] respectively.
				 */
				normalized_uvs?: boolean
				/**
				 * Vertex normals. Can be either indexed via the `polys` section, or be a quad-list if mapped 1-to-1 to the positions and UVs sections.
				 */
				normals?: readonly [number, number, number][]
				polys: 'tri_list' | 'quad_list' | readonly (readonly [unknown, unknown, unknown][])[]
				positions?: readonly [number, number, number][]
				/**
				 * Vertex UVs. Can be either indexed via the `polys` section, or be a quad-list if mapped 1-to-1 to the positions and normals sections.
				 */
				uvs?: readonly [number, number][]
			}
			render_group_id?: number
			/**
			 * This is the initial rotation of the bone around the pivot, pre-animation (in degrees, x-then-y-then-z order).
			 * Title: Rotation
			 */
			rotation?: readonly unknown[]
			/**
			 * Adds a mesh to the bone's geometry by converting texels in a texture into boxes.
			 * Title: Texture Meshes
			 */
			texture_meshes?: readonly {
				/**
				 * The pivot point on the texture (in *texture space* not entity or bone space) of the texture geometry.
				 */
				local_pivot?: [number, number, number]
				/**
				 * The position of the pivot point after rotation (in *entity space* not texture or bone space) of the texture geometry.
				 */
				position?: [number, number, number]
				/**
				 * The rotation (in degrees) of the texture geometry relative to the offset.
				 */
				rotation?: [number, number, number]
				/**
				 * The scale (in degrees) of the texture geometry relative to the offset.
				 */
				scale?: [number, number, number]
				/**
				 * The friendly-named texture to use.
				 */
				texture: string
				/**
				 * Controls how geometry depth relates to texture resolution
				 * Title: Use Pixel Depth
				 */
				use_pixel_depth?: boolean
			}[]
		}[]
		/**
		 * UNDOCUMENTED.
		 * Title: Cape
		 */
		cape?: string
		/**
		 * Title: Item Display Transforms
		 */
		item_display_transforms?: {
			gui?: A_display_transform
			firstperson_righthand?: A_display_transform
			firstperson_lefthand?: A_display_transform
			thirdperson_righthand?: A_display_transform
			thirdperson_lefthand?: A_display_transform
			ground?: A_display_transform
			fixed?: A_display_transform
			head?: A_display_transform
			embedded?: A_display_transform
			shelf?: A_display_transform
		}
	}[]
}

/**
 * UNDOCUMENTED.
 * Title: Model Schema For 1.8.0
 */
export interface ModelSchemaFor180 {
	/**
	 * UNDOCUMENTED.
	 */
	debug?: boolean
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: string
	// additionalProperties: {"additionalProperties":false,"type":"object","description":"Geometry specification.","title":"Geometry","properties":{"
}

/**
 * The minecraft resourcepack model schema for 1.16.0
 * Title: Geometry 1.16.0
 */
export interface Geometry1160 {
	/**
	 * UNDOCUMENTED.
	 */
	debug?: boolean
	format_version: FormatVersion
	/**
	 * The collection of geometries.
	 */
	'minecraft:geometry': readonly {
		/**
		 * The descriptions of the geometry.
		 * Title: Description
		 */
		description: {
			/**
			 * Entity definition and Client Block definition files refer to this geometry via this identifier.
			 * Title: Identifier
			 */
			identifier: string
			/**
			 * Assumed width in texels of the texture that will be bound to this geometry.
			 * Title: Texture Width
			 */
			texture_width?: number
			/**
			 * Assumed height in texels of the texture that will be bound to this geometry.
			 * Title: Texture Height
			 */
			texture_height?: number
			/**
			 * Offset of the visibility bounding box from the entity location point (in model space units).
			 * Title: Visible Bounds Offset
			 */
			visible_bounds_offset?: [number, number, number]
			/**
			 * Width of the visibility bounding box (in model space units).
			 * Title: Visible Bounds Width
			 */
			visible_bounds_width?: number
			/**
			 * Height of the visible bounding box (in model space units).
			 * Title: Visible Bounds Height
			 */
			visible_bounds_height?: number
		}
		/**
		 * Bones define the `skeleton` of the mob: the parts that can be animated, and to which geometry and other bones are attached.
		 * Title: Bones
		 */
		bones?: readonly {
			/**
			 * useful for items. A molang expression specifying the bone name of the parent skeletal hierarchy that this bone should use as the root transform. Without this field it will look for a bone in the parent entity with the same name as this bone. If both are missing, it will assume a local skeletal hierarchy (via the `parent` field). If that is also missing, it will attach to the owning entity's root transform.
			 * Title: Binding
			 */
			binding?: Molang
			/**
			 * This is the list of cubes associated with this bone.
			 * Title: Cubes
			 */
			cubes?: readonly {
				/**
				 * Grow this box by this additive amount in all directions (in model space units), this field overrides the bone's inflate field for this cube only.
				 */
				inflate?: number
				/**
				 * Mirrors this cube about the unrotated x axis (effectively flipping the east / west faces), overriding the bone's `mirror` setting for this cube.
				 */
				mirror?: boolean
				origin?: [number, number, number]
				/**
				 * If this field is specified, rotation of this cube occurs around this point, otherwise its rotation is around the center of the box. Note that in 1.12 this is flipped upside-down, but is fixed in 1.14.
				 * Title: Pivot
				 */
				pivot?: readonly unknown[]
				/**
				 * UNDOCUMENTED.
				 * Title: Reset
				 */
				reset?: boolean
				/**
				 * Title: Rotation
				 */
				rotation?: [number, number, number]
				/**
				 * The cube extends this amount relative to its origin (in model space units).
				 * Title: Size
				 */
				size?: readonly unknown[]
				/**
				 * This is an alternate per-face uv mapping which specifies each face of the cube. Omitting a face will cause that face to not get drawn.
				 * Title: Uv
				 */
				uv?:
					| {
							/**
							 * Specifies the UV's for the face that stretches along the x and y axes, and faces the -z axis.
							 * Title: North
							 */
							north?: E_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and y axes, and faces the z axis.
							 * Title: South
							 */
							south?: E_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the z and y axes, and faces the x axis.
							 * Title: East
							 */
							east?: E_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the z and y axes, and faces the -x axis.
							 * Title: West
							 */
							west?: E_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and z axes, and faces the y axis.
							 * Title: Up
							 */
							up?: E_direction_uv
							/**
							 * Specifies the UV's for the face that stretches along the x and z axes, and faces the -y axis.
							 * Title: Down
							 */
							down?: E_direction_uv
					  }
					| readonly unknown[]
			}[]
			debug?: boolean
			/**
			 * Grow this box by this additive amount in all directions (in model space units).
			 */
			inflate?: number
			/**
			 * This is a list of locators associated with this bone. A locator is a point in model space that tracks a particular bone as the bone animates (by maintaining it's relationship to the bone through the animation).
			 */
			locators?: {
				readonly [key: string]:
					| {
							/**
							 * Position of the locator in model space.
							 */
							offset: [number, number, number]
							/**
							 * Rotation of the locator in model space.
							 */
							rotation: [number, number, number]
							/**
							 * Discard scale inherited from parent bone.
							 */
							ignore_inherited_scale?: boolean
					  }
					| [number, number, number]
			}
			/**
			 * Mirrors the UV's of the unrotated cubes along the x axis, also causes the east/west faces to get flipped.
			 * Title: Mirror
			 */
			mirror?: boolean
			/**
			 * Animation files refer to this bone via this identifier.
			 * Title: Name
			 */
			name: string
			/**
			 * Bone that this bone is relative to. If the parent bone moves, this bone will move along with it.
			 * Title: Parent
			 */
			parent?: string
			/**
			 * The bone pivots around this point (in model space units).
			 * Title: Pivot
			 */
			pivot?: readonly unknown[]
			/**
			 * A triangle or quad mesh object. Can be used in conjunction with cubes and texture geometry.
			 */
			poly_mesh?: {
				/**
				 * If true, UVs are assumed to be [0-1]. If false, UVs are assumed to be [0-texture_width] and [0-texture_height] respectively.
				 */
				normalized_uvs?: boolean
				/**
				 * Vertex normals. Can be either indexed via the `polys` section, or be a quad-list if mapped 1-to-1 to the positions and UVs sections.
				 */
				normals?: readonly [number, number, number][]
				polys: 'tri_list' | 'quad_list' | readonly (readonly [unknown, unknown, unknown][])[]
				positions?: readonly [number, number, number][]
				/**
				 * Vertex UVs. Can be either indexed via the `polys` section, or be a quad-list if mapped 1-to-1 to the positions and normals sections.
				 */
				uvs?: readonly [number, number][]
			}
			render_group_id?: number
			/**
			 * This is the initial rotation of the bone around the pivot, pre-animation (in degrees, x-then-y-then-z order).
			 * Title: Rotation
			 */
			rotation?: readonly unknown[]
			/**
			 * Adds a mesh to the bone's geometry by converting texels in a texture into boxes.
			 * Title: Texture Meshes
			 */
			texture_meshes?: readonly {
				/**
				 * The pivot point on the texture (in *texture space* not entity or bone space) of the texture geometry.
				 */
				local_pivot?: [number, number, number]
				/**
				 * The position of the pivot point after rotation (in *entity space* not texture or bone space) of the texture geometry.
				 */
				position?: [number, number, number]
				/**
				 * The rotation (in degrees) of the texture geometry relative to the offset.
				 */
				rotation?: [number, number, number]
				/**
				 * The scale (in degrees) of the texture geometry relative to the offset.
				 */
				scale?: [number, number, number]
				/**
				 * The friendly-named texture to use.
				 */
				texture: string
				/**
				 * Controls how geometry depth relates to texture resolution
				 * Title: Use Pixel Depth
				 */
				use_pixel_depth?: boolean
			}[]
		}[]
		/**
		 * UNDOCUMENTED.
		 * Title: Cape
		 */
		cape?: string
	}[]
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Molang definition.
 */
export type Molang = string

export interface A_direction_uv {
	/**
	 * Specifies the uv origin for the face. For this face, it is the upper-left corner, when looking at the face with y being up.
	 */
	uv?: A_uv
	/**
	 * The face maps this many texels from the uv origin. If not specified, the box dimensions are used instead.
	 */
	uv_size?: A_uv
	/**
	 * Specifies the UV's for the face that stretches.
	 */
	material_instance?: string
	/**
	 * Specifies an optional rotation for the specified UV rect in 90-degree clockwise increments before applying it to a geometry cube face. If not specified, no rotation will be applied.
	 */
	uv_rotation?: unknown
}

export interface A_display_transform {
	/**
	 * Amount in degrees the block should be rotated on each axis. "rotation" is specified as [x, y, z] using floating point values and must be axis aligned, otherwise the value will be rounded to the nearest axis-aligned value.
	 */
	rotation?: readonly unknown[]
	/**
	 * Amount the block should be scaled along each axis. "scale" is specified as [x, y, z] using floating point values.
	 */
	scale?: readonly unknown[]
	/**
	 * Amount the block should be translated along each axis. "translation" is specified as [x, y, z] using floating point values.
	 */
	translation?: readonly unknown[]
	/**
	 * Offset to the pivot point around which to apply the scale. "scale_pivot" is specified as [x, y, z] using floating point values.
	 */
	scale_pivot?: readonly unknown[]
	/**
	 * Offset to the pivot point around which to apply the rotation. "rotation_pivot" is specified as [x, y, z] using floating point values.
	 */
	rotation_pivot?: readonly unknown[]
}

export interface E_direction_uv {
	/**
	 * Specifies the uv origin for the face. For this face, it is the upper-left corner, when looking at the face with y being up.
	 */
	uv?: E_uv
	/**
	 * The face maps this many texels from the uv origin. If not specified, the box dimensions are used instead.
	 */
	uv_size?: E_uv
	/**
	 * Specifies the UV's for the face that stretches.
	 */
	material_instance?: string
}

export type A_uv = readonly unknown[]

export type E_uv = readonly unknown[]
