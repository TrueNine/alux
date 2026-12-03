// alux.middleware.ts
const DEFAULT_MODELS = ["*"];
const ALUX_MARKER = "[alux-middleware]";
function isObject(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function optionList(value) {
	const raw = typeof value === "string" ? value.split(",") : Array.isArray(value) ? value : null;
	if (raw === null) return null;
	const out = raw.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean);
	return out.length > 0 ? out : null;
}
function matchesPattern(name, pattern) {
	const normalizedName = String(name).toLowerCase();
	const normalizedPattern = String(pattern).toLowerCase();
	if (normalizedPattern === "*") return true;
	if (normalizedPattern.endsWith("*")) return normalizedName.startsWith(normalizedPattern.slice(0, -1));
	return normalizedName === normalizedPattern;
}
function inScope(body, ctx) {
	const options = isObject(ctx) && isObject(ctx.options) ? ctx.options : {};
	if (options.enabled === false) return false;
	const models = optionList(options.models) || DEFAULT_MODELS;
	const bodyModel = isObject(body) ? body.model : void 0;
	const names = [ctx?.model, bodyModel].filter((name) => typeof name === "string" && name.length > 0);
	if (names.length > 0 && !names.some((name) => models.some((pattern) => matchesPattern(name, pattern)))) return false;
	const agents = optionList(options.agents);
	if (agents !== null) {
		const agent = typeof ctx?.agent === "string" ? ctx.agent : "";
		if (!agents.some((pattern) => matchesPattern(agent, pattern))) return false;
	}
	return true;
}
function appendInstruction(body, text) {
	if (!text) return;
	const tagged = `${ALUX_MARKER} ${text}`;
	if (typeof body.instructions === "string") {
		if (!body.instructions.includes(ALUX_MARKER)) body.instructions = body.instructions ? `${body.instructions}\n\n${tagged}` : tagged;
		return;
	}
	if (typeof body.system === "string") {
		if (!body.system.includes(ALUX_MARKER)) body.system = body.system ? `${body.system}\n\n${tagged}` : tagged;
		return;
	}
	if (Array.isArray(body.system)) {
		if (!body.system.some((item) => isObject(item) && typeof item.text === "string" && item.text.includes(ALUX_MARKER))) body.system.push({
			type: "text",
			text: tagged
		});
		return;
	}
	if (Array.isArray(body.messages)) {
		const systemMessage = body.messages.find((message) => isObject(message) && message.role === "system");
		if (systemMessage && typeof systemMessage.content === "string") {
			if (!systemMessage.content.includes(ALUX_MARKER)) systemMessage.content = systemMessage.content ? `${systemMessage.content}\n\n${tagged}` : tagged;
		} else body.messages.unshift({
			role: "system",
			content: tagged
		});
	}
}
function onRequest(body, ctx) {
	const request = body;
	if (!isObject(request)) return body;
	if (!inScope(request, ctx)) return body;
	const options = isObject(ctx) && isObject(ctx.options) ? ctx.options : {};
	const instructions = typeof options.instructions === "string" ? options.instructions.trim() : "";
	if (options.inject_instructions === true && instructions.length > 0) appendInstruction(request, instructions);
	return body;
}
var alux_middleware_default = { onRequest };
export { alux_middleware_default as default, inScope, matchesPattern, onRequest };
