import math
from typing import List, Dict, Any, Tuple
from scipy.optimize import linear_sum_assignment
from .geo import haversine_km

W_DIST = 1.0
W_LOAD = 1.5
W_SPEC = 0.4

def compute_variance(counts: List[int]) -> float:
    if not counts:
        return 0.0
    mean = sum(counts) / len(counts)
    return round(sum((x - mean) ** 2 for x in counts) / len(counts), 2)

def naive_assign(leads: List[Any], reps: List[Any]) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """Round-robin through reps in id order ignoring distance and workload."""
    assignments = []
    rep_counts = {r.id: r.open_leads for r in reps}
    total_dist = 0.0

    if not reps or not leads:
        return [], {"workload_variance": 0.0, "avg_distance_km": 0.0, "max_load": 0, "per_rep_counts": {}}

    for idx, lead in enumerate(leads):
        rep = reps[idx % len(reps)]
        dist = haversine_km(rep.lat, rep.lon, lead.hospital.lat, lead.hospital.lon)
        assignments.append({
            "lead_id": lead.id,
            "rep_id": rep.id,
            "distance_km": dist
        })
        rep_counts[rep.id] += 1
        total_dist += dist

    var = compute_variance(list(rep_counts.values()))
    avg_d = round(total_dist / max(len(leads), 1), 2)
    max_l = max(rep_counts.values()) if rep_counts else 0

    metrics = {
        "workload_variance": var,
        "avg_distance_km": avg_d,
        "max_load": max_l,
        "per_rep_counts": rep_counts
    }
    return assignments, metrics

def hungarian_assign(leads: List[Any], reps: List[Any]) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """Solve balanced assignment using SciPy linear_sum_assignment."""
    if not reps or not leads:
        return [], {"workload_variance": 0.0, "avg_distance_km": 0.0, "max_load": 0, "per_rep_counts": {}}

    n_leads = len(leads)
    n_reps = len(reps)
    slots_per_rep = math.ceil(n_leads / n_reps) + 2

    # Calculate max distance for normalization
    max_dist = 1.0
    for l in leads:
        for r in reps:
            d = haversine_km(r.lat, r.lon, l.hospital.lat, l.hospital.lon)
            if d > max_dist:
                max_dist = d

    # Build cost matrix: rows = leads, columns = rep slots (rep_idx * slots_per_rep + slot_k)
    cost_matrix = []
    slot_mapping = []

    for r_idx, rep in enumerate(reps):
        for k in range(slots_per_rep):
            slot_mapping.append((r_idx, rep, k))

    for lead in leads:
        row = []
        for r_idx, rep, k in slot_mapping:
            dist = haversine_km(rep.lat, rep.lon, lead.hospital.lat, lead.hospital.lon)
            norm_dist = dist / max_dist
            load_term = (rep.open_leads + k) / max(rep.capacity, 1)
            spec_term = 1.0 if lead.specialty.lower() in rep.specialty_focus.lower() else 0.0

            cost = (W_DIST * norm_dist) + (W_LOAD * load_term) - (W_SPEC * spec_term)
            row.append(cost)
        cost_matrix.append(row)

    row_ind, col_ind = linear_sum_assignment(cost_matrix)

    assignments = []
    rep_counts = {r.id: r.open_leads for r in reps}
    total_dist = 0.0

    for l_idx, col in zip(row_ind, col_ind):
        lead = leads[l_idx]
        _, rep, _ = slot_mapping[col]
        dist = haversine_km(rep.lat, rep.lon, lead.hospital.lat, lead.hospital.lon)
        assignments.append({
            "lead_id": lead.id,
            "rep_id": rep.id,
            "distance_km": dist
        })
        rep_counts[rep.id] += 1
        total_dist += dist

    var = compute_variance(list(rep_counts.values()))
    avg_d = round(total_dist / max(len(leads), 1), 2)
    max_l = max(rep_counts.values()) if rep_counts else 0

    metrics = {
        "workload_variance": var,
        "avg_distance_km": avg_d,
        "max_load": max_l,
        "per_rep_counts": rep_counts
    }
    return assignments, metrics
