# RAM Portfolio V6

## Pearl and Obsidian

The theme tokens live in `src/styles/tokens.css`. Pearl Glass uses off-white and cool blue surfaces, navy text, a bright inner edge and layered shadows. Obsidian Glass uses graphite surfaces, cooler silver highlights and teal and indigo ambient lighting. The two themes share typography, geometry and interaction behavior. The saved or system theme resolves before the first render.

Cards and small controls use translucent surfaces. Floating navigation, document menus and dialogs use a stronger fill and blur. Browsers without backdrop filters receive a solid surface. A frame-scheduled pointer listener moves subtle highlights on fine pointers.

## Composition

The hero pairs the introduction and actions with a compact current-work card. About uses an editorial narrative and three technical focus rows. The Projects collection has four entries and two columns on desktop. Each project pairs a clearly labeled conceptual workflow with implementation highlights, technology tags and available links. AgriLake retains its Planned label.

The Skills grid uses four, two or one column. Each track pairs two content-sized categories so a short group doesn’t inherit its neighbor’s height. Technology marks are served locally from `public/tech/`; conceptual skills use interface icons. Education contains two native coursework disclosures. Research can open the shared AgriVision AI detail dialog. Contact uses a single glass panel and the same controls in a drawer. The footer contains identity, documents, social links and a back-to-top action.

## Interaction

The main navigation is one landmark. Desktop secondary links live in More, and mobile navigation uses a disclosure inside the same landmark. Anchor offsets come from the measured fixed navigation shell. Active links follow section positions in document order. Native dialogs manage focus, restore it on close and lock background scrolling. Reduced-motion preferences disable decorative CSS movement and Framer Motion layout transforms.

The technology logos are from [Simple Icons 15.0.0](https://github.com/simple-icons/simple-icons/tree/15.0.0), whose distribution is licensed under CC0. Brand marks remain subject to the relevant trademark guidelines.
