export const initialSeemeeFunnel = [
  { id: 'fn-1', stage: '1. Product Discovery', eventName: 'view_item', eventCount: 280, convRateViews: 1.0, stepRate: 1.0 },
  { id: 'fn-2', stage: '2. Intent to Purchase', eventName: 'Purchse_Process_start', eventCount: 263, convRateViews: 0.9393, stepRate: 0.9393 },
  { id: 'fn-3', stage: '3. Add to Cart', eventName: 'add_to_cart', eventCount: 9, convRateViews: 0.0321, stepRate: 0.0342 },
  { id: 'fn-4', stage: '4. Checkout Initiated', eventName: 'begin_checkout', eventCount: 5, convRateViews: 0.0179, stepRate: 0.5556 },
  { id: 'fn-5', stage: '5. Purchase Completed', eventName: 'purchase', eventCount: 1, convRateViews: 0.0036, stepRate: 0.2 }
];

export const initialDailyTrackers = [
  // Google Ads Campaign Tracker — App promotion- BWORTH App-3
  { id: 'dl-1', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-05', day: 'Monday', spend: 257.51, impressions: 2892, reach: 2892, clicks: 172, ctr: 5.95, conversions: 46, convRate: 26.74, costPerConv: 5.60, avgCpc: 1.50, peakHours: '3pm-4pm, 6pm-12am', logins: 4, downloads: 79 },
  { id: 'dl-2', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-06', day: 'Tuesday', spend: 311.21, impressions: 2451, reach: 2451, clicks: 159, ctr: 6.49, conversions: 60, convRate: 37.74, costPerConv: 5.19, avgCpc: 1.96, peakHours: '5am-7pm, 9pm-12am', logins: 28, downloads: 93 },
  { id: 'dl-3', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-07', day: 'Wednesday', spend: 987.32, impressions: 8063, reach: 8063, clicks: 584, ctr: 7.24, conversions: 169, convRate: 28.94, costPerConv: 5.84, avgCpc: 1.69, peakHours: '1am-11am, 11am-12am (Uttar Pradesh)', logins: 26, downloads: 215 },
  { id: 'dl-4', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-08', day: 'Thursday', spend: 143.75, impressions: 1223, reach: 1223, clicks: 79, ctr: 6.46, conversions: 38, convRate: 48.10, costPerConv: 3.93, avgCpc: 1.82, peakHours: '1am-4am, 7am-12pm (Rajasthan)', logins: 15, downloads: 16 },
  { id: 'dl-5', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-09', day: 'Friday', spend: 860, impressions: 6596, reach: 6596, clicks: 563, ctr: 8.54, conversions: 153, convRate: 27.18, costPerConv: 5.62, avgCpc: 1.53, peakHours: '5pm-12am (Delhi)', logins: 12, downloads: 171 },
  { id: 'dl-6', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-10', day: 'Saturday', spend: 331.71, impressions: 2396, reach: 2396, clicks: 246, ctr: 10.27, conversions: 79, convRate: 32.11, costPerConv: 4.20, avgCpc: 1.35, peakHours: '7pm-12am (Punjab)', logins: 16, downloads: 126 },
  { id: 'dl-7', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-11', day: 'Sunday', spend: 547.62, impressions: 3093, reach: 3093, clicks: 379, ctr: 12.25, conversions: 108, convRate: 28.50, costPerConv: 5.07, avgCpc: 1.44, peakHours: '8am-11am (Madhya Pradesh)', logins: 31, downloads: 107 },
  { id: 'dl-8', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-12', day: 'Monday', spend: 876.1, impressions: 6118, reach: 6118, clicks: 684, ctr: 11.18, conversions: 165, convRate: 24.12, costPerConv: 5.31, avgCpc: 1.28, peakHours: '2pm-12am (Haryana)', logins: 30, downloads: 262 },
  { id: 'dl-9', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-26', day: 'Monday', spend: 485.55, impressions: 9581, reach: 9581, clicks: 842, ctr: 8.79, conversions: 222, convRate: 26.37, costPerConv: 2.19, avgCpc: 0.58, peakHours: '1am-10pm', logins: 154, downloads: 265 },
  { id: 'dl-10', campaignName: 'App promotion- BWORTH App-3', date: '2026-10-31', day: 'Saturday', spend: 489.16, impressions: 9868, reach: 9868, clicks: 843, ctr: 8.54, conversions: 242, convRate: 28.71, costPerConv: 2.02, avgCpc: 0.58, peakHours: '7am-9pm', logins: 168, downloads: 392 },
  { id: 'dl-11', campaignName: 'App promotion- BWORTH App-3', date: '2026-11-12', day: 'Thursday', spend: 924.16, impressions: 27240, reach: 27240, clicks: 1720, ctr: 6.31, conversions: 407, convRate: 23.66, costPerConv: 2.27, avgCpc: 0.54, peakHours: '2pm-12am', logins: 324, downloads: 495 },
  { id: 'dl-12', campaignName: 'App promotion- BWORTH App-3', date: '2026-11-20', day: 'Friday', spend: 1025, impressions: 30442, reach: 30442, clicks: 1679, ctr: 5.52, conversions: 403, convRate: 24.00, costPerConv: 2.54, avgCpc: 0.61, peakHours: '11am-11pm', logins: 293, downloads: 560 },
  { id: 'dl-13', campaignName: 'App promotion- BWORTH App-3', date: '2026-11-27', day: 'Friday', spend: 570.17, impressions: 23286, reach: 23286, clicks: 1183, ctr: 5.08, conversions: 290, convRate: 24.51, costPerConv: 1.97, avgCpc: 0.48, peakHours: '12pm-10pm', logins: 202, downloads: 386 },
  { id: 'dl-14', campaignName: 'App promotion- BWORTH App-3', date: '2026-11-29', day: 'Sunday', spend: 550.23, impressions: 18790, reach: 18790, clicks: 1090, ctr: 5.80, conversions: 276, convRate: 25.32, costPerConv: 1.99, avgCpc: 0.50, peakHours: '6am-11pm', logins: 184, downloads: 0 },

  // Meta Ads Campaign Tracker — BWORTH App promotion september
  { id: 'dl-15', campaignName: 'BWORTH App promotion september', date: '2026-10-06', day: 'Tuesday', spend: 687.52, impressions: 99044, reach: 90345, clicks: 993, ctr: 1.00, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.69, peakHours: '6am-12am', logins: 0, downloads: 0 },
  { id: 'dl-16', campaignName: 'BWORTH App promotion september', date: '2026-10-13', day: 'Tuesday', spend: 643.63, impressions: 109205, reach: 101310, clicks: 792, ctr: 0.73, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.81, peakHours: '4am-12am', logins: 0, downloads: 0 },
  { id: 'dl-17', campaignName: 'BWORTH App promotion september', date: '2026-11-14', day: 'Saturday', spend: 810.08, impressions: 206327, reach: 158205, clicks: 1412, ctr: 0.68, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.57, peakHours: '6am-12am', logins: 0, downloads: 0 },
  { id: 'dl-18', campaignName: 'BWORTH App promotion september', date: '2026-11-21', day: 'Saturday', spend: 825.85, impressions: 100727, reach: 84024, clicks: 1280, ctr: 1.27, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.65, peakHours: '2pm-12am', logins: 0, downloads: 0 },

  // BWORTH Traffic Campaign
  { id: 'dl-19', campaignName: 'BWORTH Traffic Campaign', date: '2026-10-17', day: 'Saturday', spend: 572.55, impressions: 7888, reach: 4473, clicks: 3304, ctr: 41.89, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 2.32, peakHours: '10am-12am', logins: 0, downloads: 0 },
  { id: 'dl-20', campaignName: 'BWORTH Traffic Campaign', date: '2026-10-19', day: 'Monday', spend: 614.70, impressions: 10058, reach: 5019, clicks: 3405, ctr: 33.85, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.18, peakHours: '1am-12am', logins: 0, downloads: 0 },

  // SEEMEE Campaigns Daily Logs
  { id: 'dl-21', campaignName: 'SEEMEE sales 2', date: '2026-11-05', day: 'Thursday', spend: 579.56, impressions: 14374, reach: 11988, clicks: 843, ctr: 5.86, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 0.69, peakHours: 'All Day', logins: 0, downloads: 0 },
  { id: 'dl-22', campaignName: 'SEEMEE - Sales-Performance Max', date: '2026-11-05', day: 'Thursday', spend: 795.56, impressions: 12252, reach: 12252, clicks: 211, ctr: 1.72, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 3.77, peakHours: 'All Day', logins: 0, downloads: 0 },
  { id: 'dl-23', campaignName: 'SEEMEE - Sales-Performance Max', date: '2026-11-10', day: 'Tuesday', spend: 790.77, impressions: 4154, reach: 4154, clicks: 454, ctr: 10.93, conversions: 0, convRate: 0, costPerConv: 0, avgCpc: 1.74, peakHours: 'All Day', logins: 0, downloads: 0 },
  { id: 'dl-24', campaignName: 'SEEMEE Sales Campaign october', date: '2026-10-21', day: 'Wednesday', spend: 595.25, impressions: 1539, reach: 1018, clicks: 326, ctr: 21.18, conversions: 13, convRate: 3.99, costPerConv: 45.79, avgCpc: 1.83, peakHours: '3pm-5pm, 7pm-12am', logins: 0, downloads: 0 },
  { id: 'dl-25', campaignName: 'SEEMEE Sales Campaign october', date: '2026-10-23', day: 'Friday', spend: 561.67, impressions: 825, reach: 517, clicks: 196, ctr: 23.76, conversions: 14, convRate: 7.14, costPerConv: 40.12, avgCpc: 2.87, peakHours: '1am-12pm', logins: 0, downloads: 0 }
];

export const initialAppAcquisition = [
  { id: 'acq-1', date: '2026-04-26', allDevices: 4, india: 4, nepal: 0, notes: 'Rollout of release: Started rollout of 64 (64) at 100%.', loginCount: 0 },
  { id: 'acq-2', date: '2026-05-19', allDevices: 127, india: 127, nepal: 0, notes: 'Peak May acquisition spike', loginCount: 0 },
  { id: 'acq-3', date: '2026-05-20', allDevices: 118, india: 118, nepal: 0, notes: 'Rollout of release: Started rollout of 73 (73) at 100%.', loginCount: 0 },
  { id: 'acq-4', date: '2026-07-29', allDevices: 191, india: 191, nepal: 0, notes: 'July growth peak', loginCount: 0 },
  { id: 'acq-5', date: '2026-08-15', allDevices: 210, india: 210, nepal: 0, notes: 'August Independence Day spike', loginCount: 0 },
  { id: 'acq-6', date: '2026-09-23', allDevices: 171, india: 170, nepal: 0, notes: 'September App Promotion peak', loginCount: 0 },
  { id: 'acq-7', date: '2026-10-08', allDevices: 16, india: 16, nepal: 0, notes: 'Rollout of release: Started rollout of 95 (95) at 100%.', loginCount: 15 },
  { id: 'acq-8', date: '2026-10-19', allDevices: 163, india: 163, nepal: 0, notes: 'Rollout of release: Started rollout of 96 (96) at 100%.', loginCount: 55 },
  { id: 'acq-9', date: '2026-10-31', allDevices: 392, india: 392, nepal: 0, notes: 'Rollout of release: Started rollout of 103 (103) at 100%.', loginCount: 168 },
  { id: 'acq-10', date: '2026-11-01', allDevices: 72, india: 72, nepal: 0, notes: 'Rollout of release: Started rollout of 104 at 100%.', loginCount: 167 },
  { id: 'acq-11', date: '2026-11-12', allDevices: 495, india: 495, nepal: 0, notes: 'November peak acquisition', loginCount: 324 },
  { id: 'acq-12', date: '2026-11-17', allDevices: 445, india: 445, nepal: 0, notes: 'Rollout of release: Started rollout of 111 at 100%.', loginCount: 274 },
  { id: 'acq-13', date: '2026-11-20', allDevices: 560, india: 560, nepal: 0, notes: 'All-time high daily installs (560)', loginCount: 293 },
  { id: 'acq-14', date: '2026-11-27', allDevices: 386, india: 386, nepal: 0, notes: '', loginCount: 202 },
  { id: 'acq-15', date: '2026-11-28', allDevices: 0, india: 0, nepal: 0, notes: '', loginCount: 270 },
  { id: 'acq-16', date: '2026-11-29', allDevices: 0, india: 0, nepal: 0, notes: '', loginCount: 184 }
];
