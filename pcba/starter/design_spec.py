"""Design intent: the one truth for your board. Everything else (checks, review packages, the hub) reads this.

The example is a tiny 12 V indicator board: connector, fuse, TVS, bulk capacitor, LED with its resistor.
Replace it with your own board. Rules:
  * every pin gets a net, every part gets a `source` (the datasheet file and page the pins and ratings came from)
  * part numbers and pinouts come from the datasheet, never from memory
  * keep values here, not in KiCad: when the design changes, change this file and regenerate
Parts marked EXAMPLE are placeholders: put in the real part and cite its datasheet.
"""

BOARD = "Example 12 V indicator"

# Net voltages relative to GND: (nominal, worst-case maximum), in volts.
NETS = {
    "VIN": (12.0, 16.0),      # at the connector: a 12 V adapter, worst case 16 V
    "VIN_F": (12.0, 16.0),    # after the fuse
    "LED_A": (2.0, 2.0),      # LED anode, set by the LED's forward voltage
    "GND": (0.0, 0.0),
}

# kind: connector | fuse | tvs | cap | res | led
# pins: {pad number: (pin name, net)}. KiCad diode and LED footprints put the cathode (K) on pad 1.
PARTS = {
    "J1": dict(kind="connector", value="12 V in", mpn="EXAMPLE JST PH 2-pin", lcsc=None,
               pins={"1": ("+", "VIN"), "2": ("-", "GND")},
               ratings={"V": 100.0, "I": 2.0}, source="JST PH datasheet, ratings table (check your copy)"),
    "F1": dict(kind="fuse", value="0.5 A hold PTC", mpn="EXAMPLE PTC 0.5A 30V", lcsc=None,
               pins={"1": ("~", "VIN"), "2": ("~", "VIN_F")},
               ratings={"V": 30.0, "I_hold": 0.5}, source="EXAMPLE: cite your fuse's datasheet page"),
    "D1": dict(kind="tvs", value="SMBJ15A", mpn="SMBJ15A", lcsc=None,
               pins={"1": ("K", "VIN_F"), "2": ("A", "GND")},
               ratings={"VRWM": 15.0, "VBR_min": 16.7, "VC": 24.4},
               source="Littelfuse SMBJ series datasheet, electrical characteristics table, SMBJ15A row"),
    "C1": dict(kind="cap", value="10 uF 25 V X5R 1206", mpn="EXAMPLE 10uF 25V X5R 1206", lcsc=None,
               pins={"1": ("~", "VIN_F"), "2": ("~", "GND")},
               ratings={"V": 25.0}, dielectric="X5R", source="EXAMPLE: cite your capacitor's datasheet"),
    "R1": dict(kind="res", value="2.2 k 0805", mpn="EXAMPLE 2.2k 0805 1%", lcsc=None,
               pins={"1": ("~", "VIN_F"), "2": ("~", "LED_A")},
               ohms=2200.0, ratings={"P": 0.125, "V": 150.0}, source="EXAMPLE: 0805 thick-film, 0.125 W, 150 V"),
    "D2": dict(kind="led", value="red 0603", mpn="EXAMPLE red LED 0603", lcsc=None,
               pins={"1": ("K", "GND"), "2": ("A", "LED_A")},
               ratings={"If_max": 0.020, "Vf": 2.0}, source="EXAMPLE: cite your LED's datasheet"),
}

# Margins the checks apply.
RULES = {
    "power_derating": 0.8,   # a resistor may dissipate at most 80 % of its rating at the worst-case voltage
}
