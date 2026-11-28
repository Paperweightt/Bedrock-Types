// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\dialogue\dialogue.json
/**
 * Specifies the dialogue scenes.
 * Title: NPC Dialogue
 */
export interface BehaviorDialogueDocument {
	format_version: FormatVersion
	/**
	 * Specifies the dialogue of an npc.
	 */
	'minecraft:npc_dialogue': {
		/**
		 * The different scenes.
		 * Title: Scenes
		 */
		scenes?: readonly {
			/**
			 * This is where you can create buttons for your NPC.
			 * Title: Buttons
			 */
			buttons?: readonly {
				/**
				 * Set the text that is going to be displayed on your NPC’s button.
				 * Title: Name
				 */
				name?: string | RawText
				/**
				 * allows you to add commands which will be run in-game when the button is pressed.
				 * Title: Commands
				 */
				commands?: readonly string[]
			}[]
			/**
			 * This is where you can add or change a name for your NPC dialogue box. This is an optional property that is useful for dynamically changing NPC names.
			 * Title: NPC Name
			 */
			npc_name?: string | RawText
			/**
			 * This is where you can define which commands will fire when the NPC dialogue box closes.
			 * Title: On Close Commands
			 */
			on_close_commands?: readonly string[]
			/**
			 * This is where you can define which commands will fire when the NPC dialogue box opens.
			 * Title: On Close Commands
			 */
			on_open_commands?: readonly string[]
			/**
			 * This is the name you will use to call this scene in-game. This is a required property.
			 * Title: Scene Tag
			 */
			scene_tag: string
			/**
			 * This is where you enter the dialogue you want your NPC to display in-game for this scene. You can type the dialogue text directly here or use raw text if you are using a language file. This is an optional property, but without it your NPC dialogue box will be empty.
			 * Title: Text
			 */
			text?: string | RawText
		}[]
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A json structure that allows for translations, or go from scores and selectors to text.
 * Title: RawText
 */
export interface RawText {
	rawtext: Rawtext
}

/**
 * The raw text component, which consists of an array of text components.
 */
export type Rawtext = readonly (string | Translate | Text | Selector | Score)[]

/**
 * A text component that will attempt to translate the given key through the languages files.
 * Title: Translate
 */
export interface Translate {
	/**
	 * The key to translate.
	 */
	translate: string
	with?: With
}

/**
 * A simple text component, will display the text raw (without processing).
 * Title: Text
 */
export interface Text {
	/**
	 * The text to display.
	 */
	text: string
}

/**
 * A text component that turns a selector into text, will usually display like: `Player1, Player2 and Player3`.
 * Title: Selector
 */
export interface Selector {
	/**
	 * The selector to target, for dialogue files, you can use @initiator.
	 */
	selector: string
}

/**
 * A text component that grabs the score from an given target and turns its value of a specified score.
 * Title: Score
 */
export interface Score {
	/**
	 * The score text component.
	 */
	score: {
		/**
		 * A selector, player name (can be fake), or * to target who is reading the message.
		 * Title: Selector
		 */
		name: string
		/**
		 * The scoreboard objective to retrieve the value of.
		 * Title: Objective
		 */
		objective: string
	}
}

/**
 * Specifies for the translator that additional text component needs to be inserted, this will cause the translator to look for variables in the translation text and replaced them with the corresponding 'With' text component.
 */
export type With = unknown
