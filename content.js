/*
  EDIT YOUR WEBSITE HERE.
  Change the text, email, categories and artwork details in this file.
  Add image files to assets/images/ and use their filenames below.
*/
window.PORTFOLIO = {
  artist: {
    name: "Mohammad Amin",
    firstName: "Mohammad",
    lastName: "Amin",
    role: "Visual Artist",
    disciplines: "Painting, drawing, stained glass, sculpture and jewelry",
    email: "YOUR-EMAIL@example.com",
    location: "Lebanon",
    copyright: "© 2026 Mohammad Amin. All rights reserved."
  },

  homepage: {
    statementKicker: "An artistic perspective",
    statementHeading: "The Presence of the Unseen",
    statement: "I don't only paint people. I paint what happens when light leaves a place, a body, or an object, and what remains when it returns.",
    statementSignature: "LIGHT · PRESENCE · MEMORY",
    aboutHeading: "Beyond the visible.",
    aboutPreview: "My practice moves between painting, drawing, sculpture, stained glass and jewelry. I work with different materials because each one holds light differently."
  },

  about: {
    heading: "A practice shaped by light.",
    paragraphs: [
      "I am a visual artist working across painting, drawing, stained glass, sculpture and jewelry.",
      "My practice is concerned with presence and absence, memory, and the relationship between the visible world and what exists beneath it.",
      "I move between materials because each one holds, reflects, interrupts or transforms light in a different way. The material is not simply a tool; it is part of the language of the work."
    ],
    details: [
      ["Based in", "Lebanon"],
      ["Practice", "Painting · Drawing · Sculpture · Stained glass · Jewelry"]
    ]
  },

  contact: {
    message: "For exhibition inquiries, collaborations, commissions or questions about the work, please get in touch.",
    location: "Based in Lebanon"
  },

  /*
    CATEGORY COVER IMAGES:
    Replace these filenames with your own images in assets/images/.
    The cover image should be a strong representative work from that discipline.
  */
  categories: [
    {
      id: "painting",
      title: "Painting",
      countLabel: "Selected paintings",
      cover: "assets/images/painting-cover.svg",
      description: "Paintings exploring the human figure, atmosphere, light and the traces of presence."
    },
    {
      id: "drawing",
      title: "Drawing",
      countLabel: "Selected drawings",
      cover: "assets/images/drawing-cover.svg",
      description: "Studies, observations and works developed through line, tone and mark."
    },
    {
      id: "sculpture",
      title: "Sculpture",
      countLabel: "Selected sculptures",
      cover: "assets/images/sculpture-cover.svg",
      description: "Three-dimensional works exploring form, material and the human condition."
    },
    {
      id: "stained-glass",
      title: "Stained Glass",
      countLabel: "Selected works",
      cover: "assets/images/glass-cover.svg",
      description: "Experiments with transparency, colour and the movement of light through glass."
    },
    {
      id: "jewelry",
      title: "Jewelry",
      countLabel: "Selected pieces",
      cover: "assets/images/jewelry-cover.svg",
      description: "Objects and wearable pieces shaped through material, detail and form."
    }
  ],

  /*
    ADD ARTWORKS HERE.
    Copy an artwork object to add another one.
    Use a unique id with lowercase letters and hyphens.
    Put the image in assets/images/ and enter its path in image.
    Do not leave the example placeholder as a real artwork.
  */
  artworks: [
    /*
    {
      id: "work-title-01",
      category: "painting",
      title: "Artwork title",
      year: "2026",
      medium: "Oil on canvas",
      dimensions: "60 × 80 cm",
      image: "assets/images/my-painting.jpg",
      alt: "Short description of the artwork",
      description: "A short note about the work. Delete this field if you do not want a description."
    }
    */
  ]
};
