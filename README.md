# Utility Monitoring System — Stage 3.3 (Aligned Scope)

## Navigation included
1. Overview: Dashboard Utama
2. Equipment Monitoring: Compressor, N2 Generator, Boiler, WTP, LVMDP
3. Resource Monitoring: Energy, Gas, Water
4. Operational Monitoring: Area Cleanliness
5. Data Management: Import Excel, Data Explorer, Export Excel, Import History

## Excluded from current scope
- Master Data menu and CRUD
- Maintenance menu
- Standalone Parameter Compliance menu (compliance remains a section in Dashboard Overview)
- Utility Performance as a separate menu
- Application Settings menu

## Dashboard Overview KPIs
- Equipment Records
- Resource Consumption (Energy, Gas, Water remain separate)
- Parameter Compliance
- Data Freshness

## Dashboard Overview sections
- Equipment Status Overview
- Resource Consumption
- Resource Consumption Trend
- Parameter Compliance
- Recent Monitoring Activity

## Engineering/data notes
- Energy, gas, and water remain separate units and metrics.
- Use consumption fields rather than summing cumulative meter counters.
- Missing data must not be treated as zero.
- Parameters without validated warning/critical thresholds must not automatically be classified as Normal.
- Boiler daily counter aggregation and meter day-boundary logic require source validation before live calculations.

## Current state
UI scaffold only. Supabase integration and live calculations are not included in this build.
