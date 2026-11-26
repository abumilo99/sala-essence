/**
 * Buyer feedback published with the owner's approval.
 *
 * Each image is a crop of an owner-supplied WhatsApp screenshot held in
 * `private/testimonials/original/`. The chat header, phone number and profile
 * photo are removed from every derivative. The message text itself is not
 * edited. Source and crop boxes are recorded in `docs/ASSET_MANIFEST.json`.
 */

export type FeedbackItem = {
  image: string;
  width: number;
  height: number;
  name: string;
  nameNote?: string;
  quote: string;
  alt: string;
};

export const buyerFeedback: FeedbackItem[] = [
  {
    image: "/testimonials/feedback/feedback-01.jpg",
    width: 674,
    height: 518,
    name: "SÀLÀ customer",
    nameNote: "Name not shared",
    quote: "My hair is becoming long and thick, no dandruff. My scalp is very neat and soft.",
    alt: "WhatsApp feedback from a SÀLÀ ESSENCE customer saying the hair growth is fire, her hair is becoming long and thick with no dandruff, and her scalp is neat and soft.",
  },
  {
    image: "/testimonials/feedback/feedback-05.jpg",
    width: 490,
    height: 257,
    name: "SÀLÀ customer",
    nameNote: "Name not shared",
    quote: "I've noticed growth at the front of my hair and my hair is a bit fuller.",
    alt: "WhatsApp feedback from a SÀLÀ ESSENCE customer saying she noticed growth at the front of her hair and her hair is a bit fuller.",
  },
  {
    image: "/testimonials/feedback/feedback-03.jpg",
    width: 531,
    height: 185,
    name: "Mila",
    quote: "Honestly, your products na baddest.",
    alt: "WhatsApp feedback from Mila saying she had to drop a review because the SÀLÀ ESSENCE products are the baddest.",
  },
  {
    image: "/testimonials/feedback/feedback-08.jpg",
    width: 452,
    height: 177,
    name: "SÀLÀ customer",
    nameNote: "Name not shared",
    quote: "I did my hair three days after I collect that stuff and my hair has risen.",
    alt: "WhatsApp feedback from a SÀLÀ ESSENCE customer saying her hair rose three days after she collected the product.",
  },
  {
    image: "/testimonials/feedback/feedback-06.jpg",
    width: 572,
    height: 640,
    name: "SÀLÀ customer",
    nameNote: "Name not shared",
    quote:
      "My hair has really reduced in breaking. My front hair has started coming out more.",
    alt: "WhatsApp feedback from a SÀLÀ ESSENCE customer saying her hair has really reduced in breaking and her front hair has started coming out more.",
  },
  {
    image: "/testimonials/feedback/feedback-07.jpg",
    width: 534,
    height: 313,
    name: "Bisola",
    quote: "It really work oooo. So this set I will buy it maybe this week.",
    alt: "WhatsApp feedback from Bisola saying the product really worked and she will buy a set this week.",
  },
  {
    image: "/testimonials/feedback/feedback-04.jpg",
    width: 560,
    height: 234,
    name: "Morenikeji",
    quote: "Just four days of using the hair growth and my front hair has come out.",
    alt: "WhatsApp feedback from Morenikeji saying that after four days of using the hair growth product, her front hair has come out.",
  },
  {
    image: "/testimonials/feedback/feedback-02.jpg",
    width: 494,
    height: 142,
    name: "Deejah",
    quote: "It's a bit fuller and longer, and no more dandruff.",
    alt: "WhatsApp feedback from Deejah saying her hair is a bit fuller and longer with no more dandruff.",
  },
];

