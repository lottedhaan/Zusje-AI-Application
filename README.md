# Know the Rush Before it Arrives

A forecast and planning app for Zusje Eindhoven, made for the Main Challenge (HBO-ICT, Fontys Hogeschool) by Lotte de Haan.

For every lunch and dinner service of the coming 8 weeks the app predicts whether it will be quiet, normal or busy, and suggests how many Bediening staff to plan. Managers can save how each service actually went; the Results page compares the forecasts with reality.

- **Forecast:** a random forest about 3 weeks ahead and XGBoost with the weather forecast a few days ahead (trained on reservations 2022–2026, till data, KNMI weather and the calendar). The models run in the browser.
- **Data:** `data.json` holds the daily totals of reservations (reserved minus blokkade, Zusje Eindhoven only) and the Open-Meteo weather forecast. It is updated every morning by a scheduled task.
- **Saved updates:** stored in a Google Sheet through the script in `google_apps_script.gs`.
- **Languages and themes:** English/Dutch, dark/light.

No guest names or personal data are stored: only daily totals.
