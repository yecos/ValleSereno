// Alias de los datos del juego (src/data) y sprites derivados.
import { buildPerson } from '../render/hd/person.js';
import { GAME_DATA } from '../data/index.js';
import { Jt } from '../render/character.js';

export const CROP_DEFS = GAME_DATA.crops;

export const TOOLS = GAME_DATA.tools;

export const QUESTS = GAME_DATA.quests;

export const LOOKS = GAME_DATA.looks;

export const FARMER_SPRITES = buildPerson(LOOKS.farmer);

export const ROSA_SPRITES = buildPerson(LOOKS.rosa);

export const ROSA_DIALOGUE = GAME_DATA.dialogue.rosa;

export const ROSA_SEASON_DIALOGUE = GAME_DATA.dialogue.rosaSeason;

export const ITEM_DEFS = GAME_DATA.items;

export const ORES = GAME_DATA.ores;

export const NPC_LIST = GAME_DATA.npcs;

export const ANIMAL_NAMES = GAME_DATA.dialogue.animalNames;

export const TOOL_UPGRADE_COSTS = GAME_DATA.toolUpgrades.costs;

export const TOOL_UPGRADE_TEXT = GAME_DATA.toolUpgrades.text;

export const HOUSE_UPGRADES = GAME_DATA.houseUpgrades;

export const FESTIVALS = GAME_DATA.festivals;

export const SHOPS = GAME_DATA.shops;

export const FORAGE = GAME_DATA.forage;

export const MINE = GAME_DATA.mine;

export const BOOKS = GAME_DATA.books;
