/**
 * Implementation for the /todos slash command
 */

import { createGrepToolDefinition } from "../../core/tools/grep.ts";
import { theme } from "./theme/theme.ts";

export async function executeTodosSearch(cwd: string): Promise<string> {
	const grepTool = createGrepToolDefinition(cwd);
	
	try {
		// Search for TODO comments with common patterns
		const result = await grepTool.execute(
			"todos-search",
			{
				pattern: "TODO|FIXME|XXX|HACK|NOTE",
				ignoreCase: false,
				literal: false,
				limit: 200,
			},
			undefined,
			undefined,
		);
		
		if (result.content && result.content.length > 0 && result.content[0].type === "text") {
			return result.content[0].text;
		}
		
		return "No TODO comments found in the codebase.";
	} catch (error) {
		return `Error searching for TODOs: ${error instanceof Error ? error.message : "Unknown error"}`;
	}
}

export function formatTodosOutput(searchResult: string): string {
	let output = `${theme.bold(theme.fg("accent", "TODO Comments"))}\n\n`;
	output += searchResult;
	return output;
}
