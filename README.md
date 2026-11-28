# bedrock-types

Type-faithful TypeScript types for Minecraft Bedrock Edition JSON documents (entities, blocks, items, …), generated from JSON schemas.

## Why this exists

Mojang's [`Mojang/bedrock-schemas`](https://github.com/Mojang/bedrock-schemas) auto-generates types with systematic defects (audit below). Blockception's [`Minecraft-bedrock-json-schemas`](https://github.com/Blockception/Minecraft-bedrock-json-schemas) are hand-maintained and much stricter, but nobody ships generated TypeScript document types from them — that's the gap this library fills. [`bc-minecraft-bedrock-types`](https://github.com/Blockception/minecraft-bedrock-language-server) (Blockception's types package, now part of their language server) only covers primitives and domain values (`Filter`, `FormatVersion`, `Coordinate`, `Selector`), not document schemas — we depend on it for those primitives rather than reimplementing.

**Source of truth: Blockception's schemas** (pinned commit in `scripts/schema-source.json`). Rationale:

- `additionalProperties: false` everywhere → exhaustive interfaces that catch typos (Mojang: 0 of 662 object schemas are closed)
- Versioned, hand-authored sources (`source/resource/entity/1.10.0/entity.json`) with proper `"minecraft:client_entity"` keys (Mojang's generator fused the key into `"minecraft:client_entityattachable"`)
- `patternProperties`/`propertyNames` usage, correct-typed `default`s, real enum coverage for filters

## Usage

```sh
npm i @paperweightt/bedrock-types   # or: pnpm add / yarn add / bun add
```

```ts
import { BehaviorEntities } from '@paperweightt/bedrock-types'

type EntityDoc = BehaviorEntities.EntityDocument
const components = entityDoc['minecraft:entity']?.components
```

## How it works

```sh
pnpm fetch:schemas   # download the pinned schema snapshot into vendor/ (gitignored)
pnpm generate        # schemas -> src/generated/*.ts (runs biome on the output)
pnpm check           # type-check
pnpm lint            # biome
pnpm build           # emit declarations to dist/
```

The generator (`scripts/generate.ts`) emits one self-contained module per schema file into `src/generated/` (mirroring the schema tree), plus a namespace barrel so same-named types across domains stay collision-free.

It deliberately fixes the failure modes found in Mojang's types:

- `oneOf`/`anyOf` stay unions (Mojang's generator collapsed them to a single branch — e.g. `minecraft:attack`'s `damage` became `number[]`)
- `minItems === maxItems` arrays become tuples (`[number, number]`), not `number[]`
- namespaced keys stay as quoted properties (no key mangling)
- string-only `enum`s become literal unions; `pattern`-refined strings widen soundly to `string`
- empty schemas become `Record<string, never>`, not `{}`
- `additionalProperties: true` becomes an index signature

## Audit: type issues in Mojang/bedrock-schemas (v1.26.60)

### Generated types don't match the schemas

- **`oneOf` unions collapse to a single branch.** The schema for `minecraft:attack` defines `damage` as `oneOf` number | array | object, but the generated type is only `damage?: number[]` (`types/bp/entities/components/MinecraftAttack.d.ts`) — the number and object forms are silently dropped even though the JSDoc mentions them.
- **Tuple constraints are lost.** Arrays with `minItems: 2, maxItems: 2` (e.g. damage `[min, max]` ranges) become `number[]` instead of `[number, number]` in the generated types (`AttackDamage.d.ts`).
- **Hand-written `common` types disagree with the schemas.** `schemas/common/filter_test.schema.json` types `value` as `integer`, but `IFilterTest` in `types/common/index.d.ts` allows `string | number | boolean`.

### Loose / missing constraints in the schemas

- **No `additionalProperties: false` anywhere.** 662 object schemas accept arbitrary extra keys, so typos in property names (`effect_amplfier`) pass validation and the generated interfaces can't be made exhaustive.
- **`format_version` is an unvalidated plain string** in every document schema (`bp/animations/index.schema.json`, `bp/entities/index.schema.json`, etc.) — no pattern for `major.minor.patch` and no enum of known versions.
- **Well-known enums are typed as free-form strings.** In `schemas/common/filter_test.schema.json`, `test`, `subject`, `operator`, and `domain` have no `enum`/`pattern`, even though they come from small closed sets (`"=="`, `"not"`, `"self"`, `"has_equipment"`, …).
- **Numbers are almost entirely unbounded.** ~1,309 of ~1,376 numeric properties have no `minimum`/`maximum`, so out-of-range values (negative priorities, huge counts) validate fine.
- **`number` vs `integer` is inconsistent.** 31 properties with clearly integral semantics (`damage`, `priority`, `count`, `version`, `weight`) are typed as `number`, while similar fields elsewhere use `integer`.
- **No `patternProperties` usage at all**, so dynamic maps of namespaced keys (e.g. component/attribute identifiers in `entity_entity_component_definitions.schema.json`) can't be strongly typed.
- **One root schema has no `type`.** `schemas/bp/loot_tables/loot_loot_condition.schema.json` omits the top-level `type` keyword entirely.

### Data bugs in the schemas

- **Wrong-typed `default` values.** `entity_minecraft_boss.schema.json` sets `"default": 55` on the string property `name`; `entity_minecraft_behavior_hide.schema.json` and `entity_minecraft_behavior_move_to_poi.schema.json` set `"default": null` on string properties.
- **68 schemas are empty objects** (`"properties": {}`), e.g. the flag components `minecraft:can_climb`, `minecraft:can_fly`, `minecraft:is_baby` — producing empty interfaces that accept nothing yet match `{}`.

### Documentation / metadata gaps

- **376 properties have no `description`**, which also degrades the JSDoc in the generated `.d.ts` files.
- **Non-standard VS Code keywords** — `defaultSnippets` appears in 242 schemas but is not part of JSON Schema draft-07; other editors ignore or choke on it.
- **Mixed `$schema` draft URLs** — 744 schemas use `http://json-schema.org/draft-07/schema#`, one uses the `https://` variant.
- **Sparse, inconsistent `$id`s** — only 46 of 744 schemas declare `$id`, with mixed formats (`legacy/molang_expression`, `world_common/filter_test`, `animation/animation_document`), making cross-file `$ref` resolution unreliable.
