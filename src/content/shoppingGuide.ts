import type { ContentSection } from "./types";

export const SHOPPING_SECTIONS: readonly ContentSection[] = [
  {
    id: "better-sleep",
    heading: "Better Sleep Begins with Your Mattress",
    blocks: [
      {
        kind: "paragraph",
        text: "Your mattress has the potential to make or break a good night’s sleep. Tossing and turning at night or waking up feeling stiff in the morning are signs that your current mattress is no longer the best for you. Your body appreciates a comfortable, supportive mattress and will let you know if what you are sleeping on is not up to the task!",
      },
    ],
  },
  {
    id: "when-to-replace",
    heading: "You Need a New Mattress If...",
    blocks: [
      {
        kind: "list",
        items: [
          "Your mattress is 7 to 10 years old.",
          "You wake up with stiffness, numbness, aches, and pains.",
          "You had a better night’s sleep somewhere other than your own bed (such as a hotel or friend’s guest room).",
          "Your mattress shows signs of overuse (it sags, has lumps, you can feel the coils, etc.)",
        ],
      },
    ],
  },
  {
    id: "how-to-shop",
    heading: "Shopping for Your New Mattress",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Before you head out to shop for your new mattress be sure you have on comfortable clothes. If you have a partner you should shop together. Be prepared to spend time making your selection – try out as many different mattresses as it takes to find the right one.",
          "Select your size. If the size you currently have is working, then just replace it with the same size. If you feel you need more sleeping surface then increase the size of your mattress. Remember: changing the size of your mattress means you will need to purchase new linens, headboard, and possibly a frame.",
          "Select your comfort. This is a decision that has to be made by you and/or your partner. Always evaluate a mattress for comfort and support. The mattress that best addresses these needs is the mattress for you.",
          "Look for proper support. A mattress and foundation must support the body at all points with the spine in the same alignment as a person with good standing posture.",
          "Take the mattresses for a “Test Drive”. Experts say to lie down on the mattress in your normal sleeping position; lie on the mattress for as long as it takes to determine whether you like it or dislike it. We found that a 15 minute “Test Drive” can predict long-term satisfaction.",
        ],
      },
    ],
  },
  {
    id: "what-to-look-for",
    heading: "What to Look for When Buying a Mattress",
    blocks: [
      {
        kind: "paragraph",
        text: "Comfort. Gone are the days when a mattress had to be stiff-as-a-board to be good for you. And it is interesting to note that recent studies suggest that a medium-firm mattress is more likely to improve back pain than a firm mattress.",
      },
      {
        kind: "paragraph",
        text: "You will sleep best when your bed helps you feel cradled in comfort. Today’s top quality mattress/foundation ensembles are built for just that – superior comfort. Luxurious new cushioning materials and extra-soft surface treatments create more of a plush, comfortable feel.",
      },
    ],
  },
  {
    id: "mattress-sizes",
    heading: "Mattress Sizes",
    blocks: [
      {
        kind: "table",
        caption: "Mattress sizes in inches",
        columns: ["Size", "Width x length"],
        rows: [
          ["Twin", "38” x 75”"],
          ["Twin XLong", "38” x 80”"],
          ["Full", "53” x 75”"],
          ["Full XLong", "53” x 80”"],
          ["Queen", "60” x 80”"],
          ["California King", "72” x 84”"],
          ["King", "76” x 80”"],
        ],
      },
    ],
  },
  {
    id: "comfort-level",
    heading: "Comfort Level",
    blocks: [
      {
        kind: "list",
        items: [
          "Firm",
          "Cushion Firm",
          "Plush",
          "Ultra Plush",
          "Pillow Top",
          "Plush Pillow Top",
          "Ultra Plush Pillow Top",
          "Euro Top",
          "Box Top",
        ],
      },
    ],
  },
  {
    id: "mattress-terms",
    heading: "Mattress Terms",
    blocks: [
      {
        kind: "definitions",
        items: [
          { term: "Ticking", text: "The mattress’s outermost layer." },
          { term: "Upholstery Layers", text: "Materials used under the quilt to add to the comfort and firmness of the mattress." },
          { term: "Standard Foams", text: "There are countless types of foam materials with a variety of different feels. They can consist of man made materials (mainly polyurethane), and natural fibers such as wool, cashmere, and silk." },
          { term: "Specialty Foams", text: "Latex and Visco Elastic Memory Foam each have their own unique properties." },
          { term: "Latex Foam", text: "A natural, biodegradable foam that comes from the rubber tree found in the rain forests of South America. Farmers view the latex as a replenishable source of income that outweighs the value of the land to a logging operation. Each bed made helps save 8.5 acres of virgin rain forest from being chopped down. Latex contours to your body, distributes your body weight evenly, minimizes pressure points, reduces motion transfer, is naturally resistant to bacteria, mold, mildew, mites, and other odor causing germs, and has an open cell structure that enables the mattress to breathe – allowing the release of body heat and moisture." },
          { term: "Visco Foam", text: "A man made foam that reacts to body temperature and body weight, conforming and molding to the shape of your body. This is the foam that was developed for NASA to provide comfort for traveling astronauts. Visco molds and contours to your body, spreading your weight over the entire sleeping surface. When you move, the foam gradually returns to its original position. It minimizes pressure points, reduces motion transfer, and is highly resistant to bacteria, mold, mildew, mites, and other odor causing germs. Another benefit to Visco Foam mattresses is that they do not need to be turned." },
          { term: "Innerspring", text: "Provides even distribution and support for proper spine alignment." },
          { term: "Coil Counts", text: "Count based on a full size mattress. The higher the coil count the more coils in the mattress. There are many variables in coil design, function, and durability in mattress manufacturing today; to understand individual coil specifics would take days of research." },
          { term: "Coil Wire Gauge", text: "The lower the gauge number, the thicker the wire." },
          { term: "Edge Support", text: "Added rigidity found at the edge of the mattress, increasing the usable sleep surface by 10%, offers a solid place to sit at the edge of the mattress, and helps prolong the life of your mattress." },
          { term: "Handles", text: "Let you reposition the mattress on the box spring; they are not meant to support the full weight of the mattress." },
          { term: "Non Flip", text: "Most new mattresses are non-flip one sided mattresses. Helps prolong the life of the mattress and eliminates the hassle of mattress flipping." },
          { term: "Box Spring", text: "Combination of steel coils and modules on a wood base that adds support and firmness to the mattress. Acts as a shock absorber. Most of today’s mattresses are not manufactured to use box springs." },
          { term: "Semi-Flex Box Spring", text: "A unique grid/leg assembly which is very efficient, firm, durable, and noiseless. Most of today’s mattresses are manufactured to use semi-flex box springs." },
          { term: "Foundation", text: "A wood and foam platform to set your mattress on. They have no give or shock absorbing abilities. Many of today’s mattresses are manufactured to use foundations." },
          { term: "Corner Guards", text: "Help keep the foundation’s fabric from chafing against the metal corners of the bed frame." },
        ],
      },
    ],
  },
  {
    id: "mattress-care",
    heading: "When You Get Your Mattress Home",
    blocks: [
      { kind: "paragraph", text: "You can increase the lifetime of your mattress with a few simple procedures." },
      {
        kind: "definitions",
        items: [
          { term: "Rotating Your Mattress", text: "Mattresses today are made much thicker than they used to be. Because of that, you may notice body impressions developing. This is an indication that your mattress is performing properly and conforming to your body. This is not a defect, but totally normal. To equalize these impressions, it is recommended that you rotate your mattress every 30 days during the first year. Thereafter, your mattress should be rotated every three months. If you have a one-sided mattress rotate the mattress from end to end – that is, move the mattress 180 degrees. The foot of the mattress is now at the head, and vice versa. If you have a two-sided mattress, rotate it as above, and then turn it over so the bottom is now on top." },
          { term: "Cleaning", text: "It is recommended that a mattress pad be used on your new mattress. Vacuuming is the only recommended cleaning method. If you must clean a stain use a mild soap with cold water and dry thoroughly." },
          { term: "Foundation", text: "The purpose of the foundation or box spring is to extend the life of the mattress." },
          { term: "Frames", text: "A good quality mattress should be supported by a good quality frame. King and Queen mattresses should be supported by frames that include a strong cross support to prevent sagging and add years to the life of your mattress set." },
        ],
      },
    ],
  },
];
