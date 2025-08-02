import superBubble from "next/font/local";

// Font files can be colocated inside of `app`
const SuperBubble = superBubble({
  src: "./SuperBubble.ttf",
  display: "swap",
  variable: "--font-super-bubble",
});

export { SuperBubble };
