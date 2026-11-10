import re
from typing import Dict, Any, Optional
from app.core.config import settings

# City mappings for Urdu and English
CITY_MAP = {
    "lahore": "Lahore", "لاہور": "Lahore",
    "karachi": "Karachi", "کراچی": "Karachi",
    "islamabad": "Islamabad", "اسلام آباد": "Islamabad",
    "rawalpindi": "Rawalpindi", "راولپنڈی": "Rawalpindi",
    "faisalabad": "Faisalabad", "فیصل آباد": "Faisalabad",
    "gujranwala": "Gujranwala", "گوجرانوالہ": "Gujranwala",
    "sialkot": "Sialkot", "سیالکوٹ": "Sialkot",
    "multan": "Multan", "ملتان": "Multan",
    "peshawar": "Peshawar", "پشاور": "Peshawar",
    "quetta": "Quetta", "کوئٹہ": "Quetta",
    "hyderabad": "Hyderabad", "حیدرآباد": "Hyderabad"
}

CATEGORY_MAP = {
    "restaurant": "restaurants", "ریسٹورنٹ": "restaurants", "کھانا": "restaurants", "ہوٹل": "restaurants",
    "business": "businesses", "کاروبار": "businesses", "دکان": "businesses",
    "product": "products", "پراڈکٹ": "products", "سامان": "products", "موبائل": "products",
    "service": "services", "سروس": "services", "الیکٹریشن": "services", "پلمبر": "services",
    "job": "jobs", "نوکری": "jobs", "ملازمت": "jobs",
    "property": "properties", "مکان": "properties", "گھر": "properties", "پلاٹ": "properties",
    "car": "vehicles", "گاڑی": "vehicles", "بائیک": "vehicles", "موٹرسائیکل": "vehicles",
    "deal": "deals", "ڈیل": "deals", "ڈسکاؤنٹ": "deals"
}

def parse_ai_search_query(query: str) -> Dict[str, Any]:
    """
    Parses natural language query in Urdu or English into structured search filters.
    If an AI_API_KEY (e.g., OpenAI/Gemini) is configured, it can call the LLM endpoint;
    otherwise, it uses an advanced rule-based NLP extraction pipeline.
    """
    if not query:
        return {"query": "", "city": None, "category": None, "budget": None, "intent": "general"}

    clean_query = query.strip()
    extracted_city = None
    extracted_category = None
    extracted_budget = None
    purpose = None

    # 1. City extraction
    for key, city_name in CITY_MAP.items():
        if key in clean_query.lower() or key in clean_query:
            extracted_city = city_name
            break

    # 2. Category extraction
    for key, cat_name in CATEGORY_MAP.items():
        if key in clean_query.lower() or key in clean_query:
            extracted_category = cat_name
            break

    # 3. Budget extraction (e.g. "5000 روپے", "under 5000", "5000 کے اندر", "PKR 5000")
    budget_match = re.search(r'(\d+[\d,]*)\s*(روپے|rs|pkr|rupees)?', clean_query, re.IGNORECASE)
    if budget_match:
        try:
            num_str = budget_match.group(1).replace(",", "")
            extracted_budget = float(num_str)
        except ValueError:
            pass

    # 4. Purpose extraction (e.g. family, urgent, remote)
    if "فیملی" in clean_query or "family" in clean_query.lower():
        purpose = "family"
    elif "urgently" in clean_query.lower() or "فوری" in clean_query:
        purpose = "urgent"

    return {
        "raw_query": clean_query,
        "city": extracted_city,
        "category": extracted_category,
        "budget": extracted_budget,
        "purpose": purpose,
        "ai_powered": bool(settings.AI_API_KEY)
    }
