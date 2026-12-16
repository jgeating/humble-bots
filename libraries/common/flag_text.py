"""Flags in plain words for readers. Collectors write terse flag codes (`differs_from_earlier:mass_kg`,
`basis:search_summary`, 340 kinds in arms alone); the pages show `doubts`, one sentence per flag, made here.

    doubts(flags) -> [sentence, ...]   deduplicated, internal bookkeeping flags left out

Rules are tried in order; the first that matches writes the sentence. A flag no rule knows is still shown, with its
underscores and field names put into words, so a new flag code never reaches a reader raw.
"""
import re

FIELD = {"mass_kg": "mass", "reach_mm": "reach", "payload_kg": "payload", "repeatability_mm": "repeatability",
         "dof": "number of axes", "price_usd": "price", "joints": "joint ranges", "joints.range_deg": "joint ranges",
         "tcp_speed_mps": "tool speed", "size_mm": "frame size", "airflow_max_m3h": "max airflow",
         "pressure_max_Pa": "max static pressure", "noise_dBA": "noise", "power_W": "power", "speed_rpm": "speed",
         "voltage_V": "voltage", "current_A": "current", "pq_curve": "airflow-pressure curve", "depth_mm": "depth",
         "mass_kg_m": "mass per metre", "corner_hole_pitch_mm": "corner hole pitch", "corner_hole_d_mm": "corner hole size",
         "alloy": "alloy", "outer_w_mm": "width", "outer_h_mm": "height", "bore_mm": "bore",
         "wall_mm": "wall thickness", "T_peak_Nm": "peak torque", "T_rated_Nm": "rated torque"}
INTERNAL = re.compile(r"^(not_in_vendor_master|belongs_to_space|image_content_type|image_avif|fill:|columns_aligned|"
                      r"joint_range_min_max_keys|interbotix_x_series|conflicts_with_earlier_drop_expected|recad:|"
                      # how a drawing or table was read: provenance for collectors, not a doubt for readers
                      r"shape:|letters_from_drawing|letters_inferred|column_meaning_inferred|section_assumption|"
                      r"section_missing|outer_is_ear_envelope|from_table:|alloy_page_level|no_price|rfq_only|"
                      r"series_unknown|standard_not_stated|density_assumed|borderline:|pitch_column_|outer_w_h_read_as|"
                      r"corner_hole_is_slot|series_level_listing|section_image_is_photo|no_drawing:|outer_h_not_tabulated|"
                      r"corner_hole_count_assumed|no_published_mass|outer_envelope_not_dimensioned|distributor$|series_code:)")


def _f(s):
    """Field code(s) to words: 'mass_kg' -> 'mass', 'dof,reach_mm' -> 'number of axes and reach'."""
    s = re.split(r"\s*[=(]", s or "")[0]   # "outer_w_mm=B (why…)" -> the field alone
    parts = [FIELD.get(p.strip(), p.strip().replace("_", " ")) for p in re.split(r"[,+]", s) if p.strip()]
    return " and ".join(parts) or "a value"


def _cap(s):
    s = s.strip()
    return (s[0].upper() + s[1:] + ("" if s.endswith(".") else ".")) if s else s


RULES = [  # (pattern on the whole flag, sentence maker from the match)
    (r"^spotcheck:\w+:(?:image|picture|photo)", lambda m: "A spot check found the photo does not show this exact model"),
    (r"^spotcheck:differs:([\w.]+):(.+?) vs (.+?)(?: \((.+)\))?$",
     lambda m: f"A spot check found {_f(m[1])} {m[3]}{' at ' + m[4] if m[4] else ''}; the record says {m[2]}"),
    (r"^spotcheck:(?:doubtful|differs):([\w.]+)\s*\((.+?)\)?$",
     lambda m: f"A spot check doubts the {_f(m[1])}: {m[2].replace('systematic: ', '').rstrip(')')}"),
    (r"^spotcheck:wrong:(.+)$", lambda m: f"A spot check found {_f(m[1])} wrong; a correction is due"),
    (r"^spotcheck:image_family_unflagged", lambda m: "The photo shows the whole series, not this size alone"),
    (r"^spotcheck:unsupported:(.+)$", lambda m: f"A spot check could not find {_f(m[1])} on the cited page"),
    (r"^spotcheck:(.+)$", lambda m: f"Spot check note: {m[1].replace('_', ' ').replace(':', ', ')}"),
    (r"^(mass|reach|payload|repeatability|price|dof)_conflict:(.+)$",
     lambda m: f"Sources disagree on {_f(m[1])} ({m[2].replace('_', ' ').strip()})"),
    (r"^(?:conflict|source_conflict|source_disagrees|sources_disagree|maker_sites_disagree|robodk_conflict):([\w.]+)(?:[:_ ](.*))?$",
     lambda m: f"Sources disagree on {_f(m[1])}" + (f" ({m[2].replace('_', ' ').strip()})" if m[2] else "")),
    (r"^conflict_(\w+?):(.+)$", lambda m: f"Sources disagree on {_f(m[1])} ({m[2].replace('_', ' ')})"),
    (r"^(?:conflict|source_conflict):(.+)$", lambda m: f"Sources disagree: {m[1].replace('_', ' ').strip()}"),
    (r"^sources_conflict_on_(\w+)$", lambda m: f"Sources disagree on {_f(m[1].replace('_', ','))}"),
    (r"^(\w+?)_conflict(?:_on_page)?$|^(?:conflict|sources_disagree)_(\w+)$", lambda m: f"Sources disagree on {_f(m[1] or m[2])}"),
    (r"^differs_from_earlier:(.+)$", lambda m: f"{_f(m[1])} differs between two readings of the source; the newer one is shown"),
    (r"^(?:read_from_image|from_spec_image):(.+)$", lambda m: f"{_f(m[1])} read from a picture of the spec sheet, not from text"),
    (r"^from_drawing:(.+)$", lambda m: f"{_f(m[1])} measured from a drawing"),
    (r"^from_arm_lengths", lambda m: "Reach added up from the published arm lengths"),
    (r"^(?:from_series_name|from_model_name):(.+)$", lambda m: f"{_f(m[1])} taken from the model or series name"),
    (r"^derived:([\w.]+)", lambda m: f"{_f(m[1])} worked out from other published figures"),
    (r"^(?:search_snippet_only|snippet_only|search_summary_only|summary_only|basis:search_summary)",
     lambda m: "Values come from a web search summary; the maker's page was not read"),
    (r"^(?:page_fetch_unavailable|unverified_by_fetch|fetch_blocked)", lambda m: "The maker's page could not be opened to confirm the values"),
    (r"^(?:source:third_party|aggregator_source|third_party_only|source_search_page|payload_from_directory)",
     lambda m: "Values come from a third-party listing, not the maker"),
    (r"^(?:source_reseller_page|distributor_page|reseller_only|datasheet_hosted_by_distributor)(?::(.+))?",
     lambda m: "Values come from a reseller's page" + (f" ({m[1]})" if m[1] else "")),
    (r"^implausible:([\w.]+)(?::(.+))?", lambda m: f"{_f(m[1])} looks implausible" + (f" ({m[2].replace('_', ' ')})" if m[2] else "")),
    (r"^wall_unknown", lambda m: "Wall thickness not published"),
    (r"^(?:doubt|doubtful|suspect):(.+)$", lambda m: f"{_f(m[1])} is doubtful"),
    (r"^check:([\w.]+):(.+)$", lambda m: f"Check {_f(m[1])}: {m[2].replace('_', ' ')}"),
    (r"^check:(.+)$", lambda m: f"To check: {m[1].replace('_', ' ')}"),
    (r"^(?:approx_value|approx):(.+)$", lambda m: f"{_f(m[1])} is approximate"),
    (r"^payload_is_maximum", lambda m: "Payload is the maker's maximum, which may need reduced reach or speed"),
    (r"^reach_is_working_radius|^reach_from_workspace_diameter|^reach_not_stated_only_workspace",
     lambda m: "Reach is taken from the workspace size, not a stated reach"),
    (r"^out_of_scope:(.+)$", lambda m: f"Outside this library's scope ({m[1].replace('_', ' ')})"),
    (r"^(?:eur|gbp|cad)_x[\d.]+|^converted_(?:EUR|GBP|CAD)|^price_converted", lambda m: "Price converted from another currency"),
    (r"^converted_units(?::(.+))?", lambda m: "Converted from imperial units" + (f" ({_f(m[1])})" if m[1] else "")),
    (r"^image:shared(?::(\d+))?|^image_shared_with_variants", lambda m: "The photo is shared with other sizes of the series"),
    (r"^image:series_level|^image:two_models|^image_shows|^no_image", lambda m: "The photo shows the series, not this exact model"),
    (r"^picture_from_reseller", lambda m: "The photo comes from a reseller"),
    (r"^image:(.+)$", lambda m: f"Photo note: {m[1].replace('_', ' ')}"),
    (r"^(?:discontinued_by_maker_site|legacy_product_possible|superseded_by_(.+))",
     lambda m: "May be discontinued" + (f" (superseded by {m[1].replace('_', ' ')})" if m[1] else "")),
    (r"^(?:preliminary_specs|preliminary_datasheet)", lambda m: "Specs are preliminary"),
    (r"^price_(.+)$", lambda m: f"Price note: {m[1].replace('_', ' ')}"),
]
RULES = [(re.compile(p), f) for p, f in RULES]


DROP = re.compile(r"\s*\((?:claude|gemini|chatgpt)_[\w-]+\)")   # internal drop names mean nothing to a reader


def sentence(flag):
    flag = DROP.sub("", str(flag)).strip()
    if not flag or INTERNAL.search(flag):
        return None
    for p, f in RULES:
        m = p.search(flag)
        if m:
            return _cap(f(m))
    head, _, rest = flag.partition(":")   # unknown code: still words, never raw
    words = head.replace("_", " ")
    for k, v in FIELD.items():
        words = re.sub(rf"\b{re.escape(k.replace('_', ' '))}\b", v, words)
    return _cap(words + (f": {_f(rest) if rest in FIELD else rest.replace('_', ' ')}" if rest else ""))


NOTE_WORK = re.compile(r"fetch|snippet|not opened|blocked|\b40[34]\b|\b429\b|rate.limit|robots\.txt|search.result|"
                       r"search summary|hotlink|referer|user agent|login|cookie|unreachable|\bHTTP\b|HEAD\b|"
                       r"not filed|\bfiled\b|\bflag|\bdrop\b|checked 20\d\d|earlier reading|collector", re.I)


def reader_notes(text):
    """(readable part, working part) of a free-text note: sentences about collecting go to the second."""
    if not isinstance(text, str) or not text.strip():
        return text, None
    keep, work = [], []
    for sent in re.split(r"(?<=[.;])\s+(?=[A-Z(])", text.strip()):
        (work if NOTE_WORK.search(sent) else keep).append(sent)
    return (" ".join(keep) or None), (" ".join(work) or None)


# a doubt that names a file, a drop, a schema, an agent or a fix log is a working note, never shown to readers
WORKING = re.compile(r"schema|claude|gemini|chatgpt|\bdrops?\b|\.json|\.py\b|\.md\b|\bagents?\b|collector|upkeep|"
                     r"sweep|\bround ?\d|reviews?/|supersedes|^fix\b|^section rebuilt|^envelope from|collection run", re.I)


def _short(s, n=140):
    """One short sentence for readers: long derivations in brackets go, then the tail after the first clause."""
    if len(s) <= n:
        return s
    t = re.sub(r"\s*\([^()]{30,}\)", "", s).strip()
    if len(t) > n:
        t = re.split(r"[;:]\s", t)[0]
    return _cap(t[:n].rsplit(" ", 1)[0] if len(t) > n else t)


def doubts(flags):
    out = []
    for f in flags or []:
        s = sentence(f)
        s = _short(s) if s else s
        if s and not WORKING.search(s) and s not in out:
            out.append(s)
    return out
