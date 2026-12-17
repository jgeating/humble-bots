# Brief: digital factories and new manufacturing networks, USA and Canada

The owner asked to include Forge Automation (Toronto, YC W25, software-run CNC factories, parts in 4 days). Find all
companies like it in the USA and Canada: venture-backed or software-led factories that run their own machines and sell
parts online to hardware/robotics teams (examples to check: Forge Automation, Hadrian, Re:Build Manufacturing,
Machina Labs, Daedalus (US arm?), Isembard?, Mill/“lights-out” startups, Divergent, Freeform, Seurat, Bright Machines,
Vulcan Forms (VulcanForms), Cuby?, Fathom, Paragon?, Rapid Robotics?, Plethora successors, Sendcutsend-style plants,
3D-print farms like Slant 3D, Shapeways US). Also any US/Canada network not in the existing networks drop
(libraries/shops/drops/claude/claude_n_networks_20261215.json; don't repeat those).
Schema: libraries/shops/SCHEMA.md. Use kind "digital_factory" for companies that run
their own machines and sell online/fast-turn, "network" for routing platforms, "captive_proto" for ones that only serve
contracts (Hadrian: defense/space programs). Capture processes, lead time, minimum order, quoting (instant_online /
rfq_form), industries they market to, HQ and plant locations (locations[] with city/region/country), founded, funding
note, a blurb, and machines if they publish any.
Rules: cite a page each; null beats a guess; never log in or submit quote forms; at most 20 web searches, then fetch.
Write libraries/shops/drops/claude/claude_n_digital-factories_20261216.json
(space "digital-factories"); validate. Report count and the 5 most useful for a small robotics team.
