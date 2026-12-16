"""No personal data in this public repository (AGENTS.md): a build stops on an email address that names a person.

    personal_emails(obj) -> sorted addresses in any string inside obj whose name part is not a general mailbox
    check(obj, what)     raises SystemExit listing them

General mailboxes (sales@, info@, quotes@, globalsales@ ...) are a company's public contact and may stay.
"""
import json
import re

EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
GENERAL = re.compile(r"^(?:global|us|na|eu|uk|intl)?[._-]?(?:sales|info|quotes?|rfq|support|contact|service|services|office|"
                     r"admin|orders?|engineering|hello|inquir(?:y|ies)|enquir(?:y|ies)|customerservice|cs|mail|estimating|"
                     r"purchasing|no-?reply|webmaster|marketing|help|team|general|reception|press|media|careers|jobs|hr|"
                     r"accounts?|accounting|billing|export|tech|technical|quality|shop|public|ly\.public)$", re.I)


def personal_emails(obj):
    s = obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False)
    return sorted({e for e in EMAIL.findall(s) if not GENERAL.match(e.split("@")[0])})


def check(obj, what):
    bad = personal_emails(obj)
    if bad:
        raise SystemExit(f"{what}: email addresses that name a person (public repo, AGENTS.md): {', '.join(bad)}")
