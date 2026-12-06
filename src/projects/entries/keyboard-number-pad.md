---
title: Keyboard Number Pad
date: 2026-12-05
summary: Case design, PCB design, PCB firmware, Prototyping
stack: Solidworks, KiCad, QMK (open-source keyboard firmware)
---
## Introduction

This project is originally from 2022. I am taking the time to write about it because it's a good example of my ability to jump headfirst into something and push through to figure it out. Use resources, ask questions, a bit of guesswork, and design - which is partially a form of art in this case.

Creating a keyboard has always been a goal of mine, but the prototype cost can be prohibitively expensive. Some friends were discussing availability of polycarbonate numpads and how there were not many out there. I knew this would be a great project to test my mechanical design abilities and showcase some of my keyboard design ideas in a smaller form factor.

The constraints were pretty straightforward: the case will be made out of polycarbonate, use a PCB that was on-hand from another hobby member. The rest was up to me. Design wise, I essentially shrank down a keyboard I had already been working on.

Scroll down to see some renders I made of the design, additional pictures are available at the end of this page.

<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.12.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.12.jpg" alt="top render"/>
</a>

## Nuts and Bolts

This project focused heavily on design for manufacturing and optimizing cost to be something I could personally bear, without needing someone else to purchase a one-off prototype. I know this is going to be CNC machined, so I am limited to 3-4 axis machining. The geometry is quite simple, thankfully. The PCB originally was going to be leftovers from someone else's project, but I decided to use this as an opportunity to design my own. Of course, I used resources available to me, primarily the <a href="https://wiki.ai03.com/books/pcb-design/chapter/pcb-designer-guide" target="_blank">Ai03 PCB Designer Guide</a>, which is essentially the basics for designing a PCB. Trace routing, component selection, layout, that's pretty much all up to the designer. I was able to get functioning PCBs the first time, which is a testament to the design guide really.

As I said in the introduction, the case design was a smaller version of a full size keyboard I had been working on. It is designed to be "seamless" when looking at it from the side, as that was the trend when I started designing this. There are a few ways to accomplish this, but I went with the "nested" approach; where the bottom half of the case "nests" inside of the top half of the case. There are four M3 flat head screws are countersunk into the case bottom, with a small portion of the countersink in the top half of the case. Those four scres hold the bottom to the top. There are tiny cutouts for the screw heads at the small end of the wedge, as the screw heads are flush mounted, to keep the front height low. The screw heads are at an angle, relative to the table, so the point of the flat head closest to the table would protrude if additional countersinking is not accounted for. This was a feature I was excited to see in the prototype as it's a small detail that can be easily overlooked and result in a device that does not sit flat on the table.

 The plate, which holds the Cherry MX switches in place, screws into the top half of the case with four more screws, this time M2.5. The plate is made out of aluminum, which is a very common material for keyboard plates. It is fairly rigid, but not the most rigid out there (see: brass), and allows some flex, but not a ton of flex (see: polycarbonate). 

The PCB - this is the most foreign part of the process for me. I've done 3D design/CAD modeling since high school. This whole electricity thing, with surface mounted components, Gerber files, what the heck is a VIA? Thankfully, the Ai03 guide went over all of the necessary parts of designing a functional PCB, but you still have to go through and do the work.   


## Gallery

<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.12.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.12.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.13.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.13.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.14.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.14.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/Degenpad.16.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/Degenpad.16.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/DSCF4691.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/DSCF4691.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/DSCF4692.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/DSCF4692.jpg" alt="top render" width="45%"/>
</a>
<a class="img" href="/images/projects/keyboard-number-pad/DSCF4694.jpg" target="_blank" rel="noopener" >
    <img src="/images/projects/keyboard-number-pad/DSCF4694.jpg" alt="top render" width="45%"/>
</a>







