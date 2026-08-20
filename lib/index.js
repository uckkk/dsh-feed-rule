import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "喂食规则";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "feed_rule",
    description: "喂食规则：按参数返回水族养护方案。",
    parameters: {"fish":{"type":"string","description":"鱼类（小型热带鱼/金鱼/斗鱼/大型鱼/虾类/仔鱼或幼鱼），默认小型热带鱼"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const fish = a.fish || "小型热带鱼";
  const rows = {
    "小型热带鱼": { feed: "每日1-2次，3分钟吃完的量", type: "薄片/微粒饲料", tip: "宁少勿多，喂多坏水" },
    "金鱼": { feed: "每日1次，2分钟内吃完", type: "颗粒/活食（红虫）", tip: "金鱼贪吃，易撑死，严格控量" },
    "斗鱼": { feed: "每日1次，3-4粒", type: "斗鱼专用颗粒/冻红虫", tip: "斗鱼胃小，一周可停食1天" },
    "大型鱼": { feed: "每日1次或隔日1次", type: "鱼虾/大颗粒", tip: "大型鱼少食多餐不如定时定量" },
    "虾类": { feed: "隔日1次少量", type: "虾粮/煮菠菜/黄瓜", tip: "虾类勿喂多，会浑水" },
    "仔鱼/幼鱼": { feed: "每日3-4次少量", type: "洄水/丰年虾卵/粉末饲料", tip: "幼鱼少食多餐促生长" },
  };
  const r = rows[fish] || rows["小型热带鱼"];
  return { output: { fish, feed: r.feed, type: r.type, tip: r.tip, note: "喂食铁律：七分饱、定时定量、3分钟吃完；每周停食1天让鱼清肠。" } };
})(args),
  }));
}

export { apply, inject, name };
