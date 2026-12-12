# Utility Monitoring System — Stage 3.3 Dashboard Overview

## Scope
Dashboard overview UI based on the actual Utility Monitoring Master workbook.

## Overview sections
1. Executive KPI: active assets, monitoring records, warning observations, critical observations.
2. Equipment Status: Compressor, N2 Generator, Boiler, WTP, LVMDP.
3. Resource Consumption: Energy, Gas, Water.
4. Daily Resource Consumption Trend.
5. Parameter Compliance: Normal, Warning, Critical, Unclassified.
6. Recent Monitoring Activity.

## Source workbook fields used
- Active assets: `Master_Aset.Aktif`
- Monitoring records: `Timestamp` / `Tanggal` from monitoring tables.
- Energy: `Pakai_147_WBP`, `Pakai_147_LWBP`, `Pakai_197_WBP`, `Pakai_197_LWBP`, `Pakai_555_WBP`, `Pakai_555_LWBP`
- Gas: `Pakai_GD67_m3`, `Pakai_GD4_m3`
- Water: `Total_Pakai`
- Compliance thresholds: `Batas_Parameter`

## Important calculation notes
- Resource consumption uses `Pakai` columns, not cumulative meter counters.
- Meter date attribution must respect `Config_Umum.jam_tutup_hari = 03`.
- Parameter compliance must only evaluate parameters with configured warning/critical thresholds.
- A parameter without warning/critical thresholds must not be automatically counted as Normal.
- Data completeness is intentionally not shown as a KPI until expected monitoring frequency/schedule is defined.
- Boiler `Steam_Output_Ton` is documented as a daily counter with reset; aggregation logic must be verified before using it as a daily total.

## Current state
This is a UI stage only. No Supabase connection or live metrics are included. All metric values are placeholders to avoid presenting invented data.

## Update
Replace `index.html`, `assets/css/style.css`, `assets/js/app.js`, and `README.md` in the existing GitHub repository.
