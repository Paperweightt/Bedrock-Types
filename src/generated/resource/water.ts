// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\water\water.json
/**
 * The properties of the water
 * Title: Water
 */
export interface ResourceWaterDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED
	 */
	'minecraft:water_settings'?: {
		/**
		 * Contains non-component settings for the water settings.
		 * Title: Water Settings Description
		 */
		description: {
			/**
			 * The identifier for these water settings.
			 * Title: Identifier
			 */
			identifier: string
		}
		/**
		 * The composition of particles in a body of water is what determines its color and how light behaves as it travels through the water
		 * Title: Particle Concentrations
		 */
		particle_concentrations?: {
			/**
			 * Concentration of chromophoric dissolved organic matter in mg/L; higher concentrations produce more yellow/yellow-brown colors
			 * Title: Cdom
			 */
			cdom?: number
			/**
			 * Concentration of chlorophyll in mg/L; higher concentrations produce more green colors
			 * Title: Chlorophyll
			 */
			chlorophyll?: number
			/**
			 * Concentration of suspended sediment in mg/L; higher concentrations produce more red/red-brown colors
			 * Title: Suspended Sediment
			 */
			suspended_sediment?: number
		}
		/**
		 * Waves are an optional effect that can be used to complement water surface animations to make your water appear more realistic.
		 * Title: Waves
		 */
		waves?: {
			/**
			 * Whether or not waves are on or off
			 * Title: Enabled
			 */
			enabled?: boolean
			/**
			 * Controls the amount of wave displacement
			 * Title: Depth
			 */
			depth?: number
			/**
			 * Controls how much the heading changes between each octave
			 * Title: Direction Increment
			 */
			direction_increment?: number
			/**
			 * Controls the size of individual waves; higher values create more tightly packed waves
			 * Title: Frequency
			 */
			frequency?: number
			/**
			 * Controls how much frequencies change in subsequent octaves
			 * Title: Frequency Scaling
			 */
			frequency_scaling?: number
			/**
			 * Controls how much each octave will blend into the neighboring octave
			 * Title: Mix
			 */
			mix?: number
			/**
			 * Determines how many layers of waves to simulate; high values result in more complex waves
			 * Title: Octaves
			 */
			octaves?: number
			/**
			 * Controls how much smaller waves are pulled into larger ones
			 * Title: Pull
			 */
			pull?: number
			/**
			 * Controls the resolutions of the fractal effect; higher values result in smoother waves
			 * Title: Sample Width
			 */
			sampleWidth?: number
			/**
			 * Adjusts the shape of the wave
			 * Title: Shape
			 */
			shape?: number
			/**
			 * Controls the starting speed of the first waves
			 * Title: Speed
			 */
			speed?: number
			/**
			 * Controls how much faster/slower subsequent octaves move
			 * Title: Speed Scaling
			 */
			speed_scaling?: number
		}
		/**
		 * Caustics are an effect that make bodies of water more realistic by projecting light rays on underwater surfaces.
		 * Title: Caustics
		 */
		caustics?: {
			/**
			 * Whether or not caustics are on or off
			 * Title: Enabled
			 */
			enabled?: boolean
			/**
			 * How many seconds to spend on each frame of animation in the caustics texture
			 * Title: Frame Length
			 */
			frame_length?: number
			/**
			 * Controls how bright the caustics effect appears
			 * Title: Power
			 */
			power?: number
			/**
			 * Controls how size of the repetition of the caustics texture
			 * Title: Scale
			 */
			scale?: number
			/**
			 * Resource location to a texture for controlling the shape of the caustics; if not used, a built-in Minecraft texture will be supplied automatically
			 * Title: Texture
			 */
			texture?: string
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string
