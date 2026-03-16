// Generates 90 days of realistic AdSense dummy data

const AD_UNITS = [
  "Homepage Banner 728x90",
  "Sidebar Rectangle 300x250",
  "In-Article Native",
  "Footer Leaderboard 728x90",
  "Mobile Anchor 320x50",
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function generateDailyData() {
  const days = [];
  const today = new Date();

  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    // Weekend dip
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const multiplier = isWeekend ? 0.65 : 1.0;

    // Gradual upward trend
    const trend = 1 + (90 - i) * 0.003;

    for (const adUnit of AD_UNITS) {
      const baseImpressions = getBaseImpressions(adUnit);
      const impressions = Math.round(baseImpressions * multiplier * trend * randomBetween(0.8, 1.2));
      const ctr = getBaseCtr(adUnit) * randomBetween(0.7, 1.3);
      const clicks = Math.round(impressions * (ctr / 100));
      const rpm = getBaseRpm(adUnit) * multiplier * trend * randomBetween(0.85, 1.15);
      const earnings = (impressions / 1000) * rpm;

      days.push({
        date: dateStr,
        adUnit,
        earnings: parseFloat(earnings.toFixed(4)),
        impressions,
        clicks,
        ctr: parseFloat(ctr.toFixed(4)),
        rpm: parseFloat(rpm.toFixed(4)),
      });
    }
  }

  return days;
}

function getBaseImpressions(adUnit) {
  const map = {
    "Homepage Banner 728x90": 12000,
    "Sidebar Rectangle 300x250": 8500,
    "In-Article Native": 15000,
    "Footer Leaderboard 728x90": 6000,
    "Mobile Anchor 320x50": 20000,
  };
  return map[adUnit] || 10000;
}

function getBaseCtr(adUnit) {
  const map = {
    "Homepage Banner 728x90": 1.2,
    "Sidebar Rectangle 300x250": 0.9,
    "In-Article Native": 2.1,
    "Footer Leaderboard 728x90": 0.6,
    "Mobile Anchor 320x50": 1.5,
  };
  return map[adUnit] || 1.0;
}

function getBaseRpm(adUnit) {
  const map = {
    "Homepage Banner 728x90": 3.50,
    "Sidebar Rectangle 300x250": 4.20,
    "In-Article Native": 5.80,
    "Footer Leaderboard 728x90": 2.10,
    "Mobile Anchor 320x50": 2.90,
  };
  return map[adUnit] || 3.00;
}

// Generate once at startup
const ALL_REPORTS = generateDailyData();

const DEMO_USER = Object.freeze({
  id: 1,
  google_id: "demo-user-123",
  email: "demo@adsensee.dev",
  display_name: "Demo User",
});

export { ALL_REPORTS, DEMO_USER, AD_UNITS };
