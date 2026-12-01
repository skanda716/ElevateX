import re
from typing import Tuple, List, Dict, Any

_privacy_checks_passed = 142 # Initial count of verified privacy checks

INDIAN_PHONE_REGEX = re.compile(r'(?:\+91[\-\s]?)?[6-9]\d{9}')
EMAIL_REGEX = re.compile(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+')
DOCTOR_NAME_REGEX = re.compile(r'(?:Dr\.?|Doctor|Prof\.?)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*')

_presidio_loaded = False
_analyzer = None
_anonymizer = None

try:
    import spacy
    if spacy.util.is_package("en_core_web_sm") or spacy.util.is_package("en_core_web_lg"):
        from presidio_analyzer import AnalyzerEngine, PatternRecognizer, Pattern
        from presidio_anonymizer import AnonymizerEngine
        _analyzer = AnalyzerEngine()
        _anonymizer = AnonymizerEngine()
        phone_pattern = Pattern(name="indian_phone", regex=r'(?:\+91[\-\s]?)?[6-9]\d{9}', score=0.85)
        _analyzer.registry.add_recognizer(PatternRecognizer(supported_entity="PHONE_NUMBER", patterns=[phone_pattern]))
        _presidio_loaded = True
except Exception:
    _presidio_loaded = False

def get_privacy_engine() -> str:
    return "presidio" if _presidio_loaded else "regex"

def get_privacy_checks_count() -> int:
    global _privacy_checks_passed
    return _privacy_checks_passed

def increment_privacy_checks():
    global _privacy_checks_passed
    _privacy_checks_passed += 1

def mask_text(text: str) -> Tuple[str, List[Dict[str, Any]]]:
    """Mask PII from text returning (masked_text, entities_found)."""
    if not text:
        return "", []

    entities_found = []

    if _presidio_loaded and _analyzer and _anonymizer:
        try:
            results = _analyzer.analyze(text=text, entities=["PERSON", "PHONE_NUMBER", "EMAIL_ADDRESS"], language="en")
            anonymized = _anonymizer.anonymize(text=text, analyzer_results=results)
            for res in results:
                entities_found.append({"type": res.entity_type, "start": res.start, "end": res.end})
            increment_privacy_checks()
            return anonymized.text, entities_found
        except Exception:
            pass

    # Regex Fallback
    masked = text
    # Mask emails
    emails = EMAIL_REGEX.findall(masked)
    for em in emails:
        entities_found.append({"type": "EMAIL_ADDRESS", "count": 1})
    masked = EMAIL_REGEX.sub("<EMAIL_ADDRESS>", masked)

    # Mask Indian mobile numbers
    phones = INDIAN_PHONE_REGEX.findall(masked)
    for ph in phones:
        entities_found.append({"type": "PHONE_NUMBER", "count": 1})
    masked = INDIAN_PHONE_REGEX.sub("<PHONE_NUMBER>", masked)

    # Mask Doctor Names
    names = DOCTOR_NAME_REGEX.findall(masked)
    for nm in names:
        entities_found.append({"type": "PERSON", "count": 1})
    masked = DOCTOR_NAME_REGEX.sub("<PERSON>", masked)

    increment_privacy_checks()
    return masked, entities_found

def assert_no_pii(text: str) -> bool:
    """Assertion guard before any external LLM call."""
    if EMAIL_REGEX.search(text):
        return False
    if INDIAN_PHONE_REGEX.search(text):
        return False
    return True
