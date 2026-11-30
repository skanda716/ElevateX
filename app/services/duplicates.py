from typing import List, Dict, Any
from difflib import SequenceMatcher

try:
    from rapidfuzz import fuzz
    _has_rapidfuzz = True
except ImportError:
    _has_rapidfuzz = False

def calculate_similarity(name_a: str, name_b: str, hosp_a: str = "", hosp_b: str = "") -> float:
    """Calculate token and word similarity score between 0 and 100."""
    na = (name_a or "").strip().lower()
    nb = (name_b or "").strip().lower()
    ha = (hosp_a or "").strip().lower()
    hb = (hosp_b or "").strip().lower()

    if _has_rapidfuzz:
        score_name = fuzz.token_set_ratio(na, nb)
        score_hosp = fuzz.WRatio(f"{na} {ha}", f"{nb} {hb}")
        return round(0.7 * score_name + 0.3 * score_hosp, 1)

    # Standard fallback using difflib and token intersection
    tokens_a = set(na.split())
    tokens_b = set(nb.split())
    intersection = tokens_a.intersection(tokens_b)
    union = tokens_a.union(tokens_b)
    jaccard = (len(intersection) / len(union) * 100) if union else 0.0

    seq_match = SequenceMatcher(None, f"{na} {ha}", f"{nb} {hb}").ratio() * 100.0
    return round(0.7 * jaccard + 0.3 * seq_match, 1)

def find_duplicates(
    new_doctor_name: str,
    hospital_name: str,
    existing_leads: List[Any],
    threshold: float = 85.0
) -> List[Dict[str, Any]]:
    """Find up to 3 candidate duplicate leads exceeding threshold."""
    candidates = []

    for l in existing_leads:
        h_name = l.hospital.name if hasattr(l, "hospital") and l.hospital else ""
        sim = calculate_similarity(new_doctor_name, l.doctor_name, hospital_name, h_name)
        if sim >= threshold:
            candidates.append({
                "lead_id": str(l.id),
                "doctor_name": l.doctor_name,
                "hospital": h_name,
                "similarity": sim
            })

    candidates.sort(key=lambda x: x["similarity"], reverse=True)
    return candidates[:3]
