// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/voxel_shapes/voxel_shape.json
/**
 * A behavior pack file that defines the voxel shape used for collision and culling of a custom block. Voxel shapes use pixel coordinates (1 block = 16 pixels) and can be referenced by the block geometry component's 'culling' property.
 * Title: Voxel Shape
 */
export interface BehaviorVoxelShapesVoxelShapeDocument {
	format_version: FormatVersion
	/**
	 * The voxel shape definition, containing a description and shape data.
	 */
	'minecraft:voxel_shape': {
		/**
		 * Contains the identifier used to refer to this voxel shape.
		 * Title: Description
		 */
		description: {
			/**
			 * Sets the identifier for this voxel shape. Used to reference this shape in the 'culling' property of the block geometry component.
			 * Title: Identifier
			 */
			identifier: VoxelShapeIdentifier
		}
		/**
		 * The shape data for this voxel shape, consisting of one or more axis-aligned bounding boxes.
		 * Title: Shape
		 */
		shape: {
			/**
			 * A list of axis-aligned bounding boxes (AABBs) that make up the voxel shape. Each box is defined by a min and max position in pixel coordinates (1 block = 16 pixels). Maximum of 32 boxes. Each box must overlap with the main 16x16x16 block region by at least 1 pixel.
			 * Title: Boxes
			 */
			boxes: readonly {
				/**
				 * The minimum (lower) corner of the bounding box in pixel coordinates [x, y, z]. Values must be in the range -30 to 30.
				 * Title: Min
				 */
				min: [unknown, unknown, unknown]
				/**
				 * The maximum (upper) corner of the bounding box in pixel coordinates [x, y, z]. Values must be in the range -30 to 30 and must be greater than the corresponding min values.
				 * Title: Max
				 */
				max: [unknown, unknown, unknown]
			}[]
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The minecraft voxel shape identifier.
 */
export type VoxelShapeIdentifier = string
