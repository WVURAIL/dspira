---
layout: page
title: Build and maintain telescope hardware
permalink: /hardware/
meta_description: "Build or maintain a DSPIRA radio telescope. Compare amplifier options, follow construction guides, and download schematics and fabrication files."
lead: Choose your parts, follow the construction guides, or find the design files for your board.
---

## Build your first telescope

Start with [the complete parts overview]({{ '/BuildingHornTelescope_Overview' | relative_url }}).
The [Horn construction module]({{ '/categories/horn-construction/' | relative_url }}) covers the antenna and stand.
[Receiver electronics]({{ '/categories/receiver-electronics/' | relative_url }}) connects the amplifier, receiver, and computer.

## Choose an amplifier

Compare [amplifier options]({{ '/LNA' | relative_url }}) before ordering parts.
You can build the DSPIRA amplifier or choose a listed ready-made option.

- [Build the DSPIRA amplifier]({{ '/DetailedLNAInstructions' | relative_url }}).
- [Parts ordering guide (view PDF)]({{ '/assets/hardware/assembly/parts-guide-v4.pdf' | relative_url }}).
- [Ask about a starter kit]({{ '/kits/' | relative_url }}).

## Maintain or fabricate a board

Match the schematic and fabrication files to your board revision before making changes.
The download includes a readable schematic, editable Altium sources, and fabrication files.
Use `fabrication/v3/` for the existing version 3 board.

[Version 3 schematic (view PDF)]({{ '/assets/hardware/design/amplifier-v3.pdf' | relative_url }})

[Download hardware design files (ZIP)](https://github.com/WVURAIL/os_radio_astro_hw/archive/refs/heads/dspira-hardware.zip){: .btn .btn-wvu-blue}

[LightWork technical guides]({{ site.lab_url }}/lightwork/) provide additional construction and measurement references.

<details markdown="1">
<summary>Earlier amplifier design notes</summary>

These institute documents explain earlier choices. Component values, bias settings, and prices may differ from your board.

- [Amplifier assembly notes (view PDF)]({{ '/assets/hardware/assembly/reference/assembly-notes.pdf' | relative_url }})
- [June 2018 assembly guide (view PDF)]({{ '/assets/hardware/assembly/reference/assembly-guide-2018-06-22.pdf' | relative_url }})
- [2017 Design and measurements (view PDF)]({{ '/assets/hardware/docs/amplifier-design-2017.pdf' | relative_url }})

Use the current construction lesson for classroom assembly.
</details>

## Propose a change

Submit board changes to [dspira-hardware](https://github.com/WVURAIL/os_radio_astro_hw/tree/dspira-hardware).
Include the board revision, editable sources, fabrication outputs, and measurements.
Use the [contribution guide]({{ '/newpost/' | relative_url }}) for classroom instructions.

The [repository map]({{ '/repository-map/' | relative_url }}) explains previous names.
The [software guide]({{ '/software/' | relative_url }}) covers telescope applications.
