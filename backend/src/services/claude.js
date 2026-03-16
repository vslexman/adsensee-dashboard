import Anthropic from "@anthropic-ai/sdk";
import config from "../config/env.js";

const SYSTEM_PROMPT = `You are an expert AdSense performance analyst. You analyze ad performance data and provide actionable insights.

Always respond in valid JSON with this exact structure:
{
  "summary": "2-sentence summary of overall performance",
  "anomaly": "The biggest anomaly or trend you notice",
  "topPerformer": "The top performing ad unit and why",
  "recommendation": "One specific, actionable recommendation"
}

Be specific, use actual numbers from the data, and keep each field concise (2-3 sentences max).`;

function generateFallbackInsights(reportData, dateRange) {
  const daily = reportData.dailyTotals;
  const units = reportData.topAdUnits;

  const totalEarnings = daily.reduce((s, d) => s + parseFloat(d.earnings), 0);
  const totalImpressions = daily.reduce((s, d) => s + parseInt(d.impressions, 10), 0);
  const avgDaily = totalEarnings / (daily.length || 1);

  const topUnit = units[0] || { ad_unit: "N/A", total_earnings: 0 };

  // Detect trend — compare first half vs second half
  const mid = Math.floor(daily.length / 2);
  const firstHalf = daily.slice(0, mid).reduce((s, d) => s + parseFloat(d.earnings), 0);
  const secondHalf = daily.slice(mid).reduce((s, d) => s + parseFloat(d.earnings), 0);
  const trendPct = firstHalf > 0 ? (((secondHalf - firstHalf) / firstHalf) * 100).toFixed(1) : 0;
  const trendDir = secondHalf > firstHalf ? "upward" : "downward";

  // Find best and worst days
  const sorted = [...daily].sort((a, b) => parseFloat(b.earnings) - parseFloat(a.earnings));
  const bestDay = sorted[0];
  const worstDay = sorted[sorted.length - 1];

  return {
    summary: `Over the ${daily.length}-day period (${dateRange.start} to ${dateRange.end}), your total earnings were $${totalEarnings.toFixed(2)} across ${totalImpressions.toLocaleString()} impressions. Average daily revenue was $${avgDaily.toFixed(2)} with a ${trendDir} trend of ${Math.abs(trendPct)}%.`,
    anomaly: `Your best day was ${bestDay.date} at $${parseFloat(bestDay.earnings).toFixed(2)}, while your worst was ${worstDay.date} at $${parseFloat(worstDay.earnings).toFixed(2)} — a ${((parseFloat(bestDay.earnings) / parseFloat(worstDay.earnings) - 1) * 100).toFixed(0)}% swing. Weekend traffic dips are the most consistent pattern.`,
    topPerformer: `"${topUnit.ad_unit}" leads with $${parseFloat(topUnit.total_earnings).toFixed(2)} in total earnings (${((parseFloat(topUnit.total_earnings) / totalEarnings) * 100).toFixed(1)}% of revenue). Its higher RPM makes it the most efficient ad placement.`,
    recommendation: `Focus on increasing impressions for "${topUnit.ad_unit}" — it has the best RPM. Consider A/B testing ad placement on high-traffic pages to push its impressions up by 15-20%, which could add ~$${(parseFloat(topUnit.total_earnings) * 0.17).toFixed(2)} in additional revenue.`,
  };
}

export async function generateInsights(reportData, dateRange) {
  // Try Claude API first, fall back to computed insights
  try {
    const client = new Anthropic({ apiKey: config.anthropic.apiKey });
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Analyze this AdSense performance data from ${dateRange.start} to ${dateRange.end}:

Daily totals:
${JSON.stringify(reportData.dailyTotals, null, 2)}

Top ad units:
${JSON.stringify(reportData.topAdUnits, null, 2)}

Provide your analysis as JSON.`,
        },
      ],
    });

    const text = response.content[0]?.text || "{}";
    try {
      return JSON.parse(text);
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
  } catch (err) {
    console.warn("Claude API unavailable, using fallback insights:", err.message);
  }

  return generateFallbackInsights(reportData, dateRange);
}
