---
title: Keyboard Number Pad
date: 2026-12-05
summary: Case design, PCB design, PCB firmware, Prototyping
stack: Solidworks, KiCad, QMK (open-source keyboard firmware)
---
## Introduction

This project is originally from 2022. I am taking the time to write about it because it's a good example of my ability to jump headfirst into something and push through to figure it out. Use resources, ask questions, a bit of guesswork, and design - which is partially a form of art in this case. Writing about it so late after I completed the project isn't the same as when I am knee deep in the weeds of trace routing, but I hope that you can still enjoy reading about the project!

Creating a keyboard has always been a goal of mine, but the prototype cost can be prohibitively expensive. Some friends were discussing availability of polycarbonate numpads and how there were not many out there. I knew this would be a great project to test my mechanical design abilities and showcase some of my keyboard design ideas in a smaller form factor.

The constraints were pretty straightforward: the case will be made out of polycarbonate, use a PCB that was on-hand from another hobby member. The rest was up to me. Design wise, I essentially shrank down a keyboard I had already been working on.

Scroll down to see some renders I made of the design, additional pictures are available at the end of this page.

<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.12.jpg" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.12.jpg" alt="top render"/>
</a>

## Nuts and Bolts

This project focused heavily on design for manufacturing and optimizing cost to be something I could personally bear, without needing someone else to purchase a one-off prototype. I know this is going to be CNC machined, so I am limited to 3-4 axis machining. The geometry is quite simple, thankfully. The PCB originally was going to be leftovers from someone else's project, but I decided to use this as an opportunity to design my own. Of course, I used resources available to me, primarily the <a href="https://wiki.ai03.com/books/pcb-design/chapter/pcb-designer-guide" target="_blank">Ai03 PCB Designer Guide</a>, which is essentially the basics for designing a PCB. Trace routing, component selection, layout, that's pretty much all up to the designer. I was able to get functioning PCBs the first time, which is a testament to the design guide really.

As I said in the introduction, the case design was a smaller version of a full size keyboard I had been working on. It is designed to be "seamless" when looking at it from the side, as that was the trend when I started designing this. There are a few ways to accomplish this, but I went with the "nested" approach; where the bottom half of the case "nests" inside of the top half of the case. There are four M3 flat head screws are countersunk into the case bottom, with a small portion of the countersink in the top half of the case. Those four scres hold the bottom to the top. There are tiny cutouts for the screw heads at the small end of the wedge, as the screw heads are flush mounted, to keep the front height low. The screw heads are at an angle, relative to the table, so the point of the flat head closest to the table would protrude if additional countersinking is not accounted for. This was a feature I was excited to see in the prototype as it's a small detail that can be easily overlooked and result in a device that does not sit flat on the table.

For the plate, which holds the Cherry MX switches in place, there's loads of plate generators online that generate Cherry MX standard switch and stabilizer cutouts based on a grid layout you design. Since this was a typical number pad, it was straightforward to generate a plate DXF file. This file can be imported into Solidworks to make the plate model. The plate screws into the top half of the case with four more screws, this time M2.5. Knowing that the part will be made out of plastic, I wanted to avoid M2 screws as they're very sensitive, even in metal. Material choice was easy for this one as I had been particularly biased towards aluminum plates. 

The PCB - this is the most foreign part of the process for me. I've done 3D design/CAD modeling since high school. This whole electricity thing, with surface mounted components, Gerber files, what the heck is a VIA? Thankfully, the Ai03 guide went over all of the necessary parts of designing a functional PCB, but you still have to go through and do the work. The PCB starts with the schematic, where the circuit is actually made. I used an ATmega32U4-M, since this was during the chip shortage I was constrained on what chips were in stock. I made the keyboard matrix pretty straightforward, added provisions for full size plus key, full size enter key, full size zero key, or split keys if one wants to make the choice to use smaller keys. Additionally, the top left key in the FN row can be swapped out for a rotary encoder because that was another popular feature at the time. Wire all of the components together in the schematic view, this is not trace routing so it only needs to be as neat as it needs to be for you to understand it. After the schematic is made, then the PCB can be designed from a physical perspective. A DXF file, exported from the aforementioned keyboard plate, gives an outline of the PCB's necessary relative locations. Associate symbols with each component, ensure that the symbols are correct as these will affect component soldering and location, and then work on placing the components. Spend a few minutes placing the necessary items where they need to be, then figure out where you want the MCU to be - don't worry, it may move as you're doing trace routing, which is up next! This is the time to make art with tiny electrical wires. Since the traces are usually visible to some degree on the final PCB, the goal is to make the trace routing look clean and efficient.


## Gallery

<div class="gallery" data-gallery>
    <a href="/images/projects/keyboard-number-pad/Degenpad.12.jpg"><img src="/images/projects/keyboard-number-pad/Degenpad.12.jpg" alt="Top Render" loading="lazy"></a>
    <a href="/images/projects/keyboard-number-pad/Degenpad.13.jpg"><img src="/images/projects/keyboard-number-pad/Degenpad.13.jpg" alt="Side Render" loading="lazy"></a>
    <a href="/images/projects/keyboard-number-pad/Degenpad.14.jpg"><img src="/images/projects/keyboard-number-pad/Degenpad.14.jpg" alt="Three-Quarter Render" loading="lazy"></a>
    <a href="/images/projects/keyboard-number-pad/DSCF4691.jpg"><img src="/images/projects/keyboard-number-pad/DSCF4691.jpg" alt="Top Photo" loading="lazy"></a>
    <a href="/images/projects/keyboard-number-pad/DSCF4692.jpg"><img src="/images/projects/keyboard-number-pad/DSCF4692.jpg" alt="Side Photo" loading="lazy"></a>
    <a href="/images/projects/keyboard-number-pad/DSCF4694.jpg"><img src="/images/projects/keyboard-number-pad/DSCF4694.jpg" alt="Bottom Photo" loading="lazy"></a>
</div>







