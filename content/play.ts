export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | {
      type: "video";
      src: string;
      caption?: string;
      sound?: boolean;
    };

export type ProjectBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | ProjectMedia;

export interface ProjectStory {
  hero: ProjectMedia;
  body: ProjectBlock[];
}

export const projectStories: Record<string, ProjectStory> = {
  readme: {
    hero: {
      type: "video",
      src: "/media/projects/draggable-demo.mp4",
      caption: "Web Based Desktop Interface",
    },
    body: [
      {
        type: "p",
        text: "README is an online interactive desktop that invites visitors into my personal archive, using gentle, text-based interactions to explore memory, sentimentality, and the intimacy of sharing stories in a space often kept private and unseen.",
      },
      { type: "h", text: "Unfolding texts as origami stars" },
      {
        type: "image",
        src: "/media/projects/star.png",
        alt: "A glass jar filled with folded origami stars",
        width: 1920,
        height: 1338,
        caption: "Photo Album - a glass jar of origami stars",
      },
      {
        type: "image",
        src: "/media/projects/unfolding.png",
        alt: "Old photographs laid out as part of the README archive",
        width: 1920,
        height: 1160,
        caption: "Old photos",
      },
      {
        type: "video",
        src: "/media/projects/star-demo.mp4",
        caption: "Unfolding",
      },
      { type: "h", text: "Connecting texts as dots" },
      { type: "video", src: "/media/projects/dots.mp4" },
      { type: "h", text: "Falling texts as rain" },
      { type: "video", src: "/media/projects/rain.mp4" },
    ],
  },
  flow: {
    hero: {
      type: "video",
      src: "/media/projects/flow.mp4",
      caption: "A compilation of led patterns",
    },
    body: [
      {
        type: "p",
        text: "Flow is a responsive light installation made from a string of LEDs mapped using MadMapper. It blends programmed visuals, real-time audio input, and live weather data to drive the movement and intensity of the light patterns. By combining the structured, electrical nature of LED circuitry with the dynamic, organic forces of wind and sound, the piece explores the tension and harmony between the natural and the synthetic.",
      },
    ],
  },
  clouck: {
    hero: {
      type: "video",
      src: "/media/projects/clouck-video-new.mp4",
      caption: "Motion of the clock.",
    },
    body: [
      {
        type: "p",
        text: "Inspired by the serene motion of clouds and the joyful essence of a merry-go-round, Clouck reimagines timekeeping as a playful and poetic experience. It features a rotating puffy cloud with rain beads and an LED-based display for the hour and minute, replacing traditional clock hands.",
      },
      { type: "h", text: "Technical Breakdown" },
      {
        type: "p",
        text: "This project uses: A stepper motor to drive the rotation of the cloud, completing one full rotation per minute. A NeoPixel 60 ring for dynamic time visualization, where 5 LEDs represent the hour and 1 LED represents the minute. A Real-Time Clock (RTC) module and Arduino Nano 33 IoT for precise synchronization of movement and lighting. A 3D-printed enclosure, modeled using Fusion 360.",
      },
      {
        type: "image",
        src: "/media/projects/clouck-pic1.jpg",
        alt: "Close-up of the Clouck LED ring with one light marking the minute",
        width: 1920,
        height: 1280,
        caption: "One led mark the minute",
      },
      {
        type: "image",
        src: "/media/projects/clouck-pic2.jpg",
        alt: "Close-up of the Clouck LED ring with five lights marking the hour",
        width: 1920,
        height: 1280,
        caption: "Five leds mark the hour",
      },
      {
        type: "video",
        src: "/media/projects/clouck.mp4",
        caption: "The clock changes from 11:05 to 11:06.",
      },
    ],
  },
  rice: {
    hero: {
      type: "video",
      src: "/media/projects/rice-vid.mp4",
      caption: "A clip for gameplay",
    },
    body: [
      {
        type: "p",
        text: "Rice!! is an alt-control arcade game where players relive a childhood dinner experience, trying to finish their meal quickly to get out and play. The challenge is to feed the veggies to the family dog to speed things up, while avoiding getting caught by your parents. If they get too angry, the game ends.",
      },
      {
        type: "p",
        text: "The game is developed in Unity and integrates physical computing elements to enhance gameplay. The custom controller features a mechanical crank assembled from laser-cut and 3D-printed components, paired with a rotary encoder and a Teensy microcontroller on a proto-board for input processing. The joystick is designed with a plastic bowl mounted on top, allowing players to control it by holding the bowl. The cabinet is constructed from CNC-cut boards, finished with primer and paste wax, and polished with vinyl prints.",
      },
      {
        type: "image",
        src: "/media/projects/rice-pic1.jpg",
        alt: "RICE!! arcade cabinet on show at alt.ctrl.GDC 2025 in San Francisco",
        width: 1920,
        height: 3412,
        caption: "RICE!! showcased at alt ctrl GDC 2025, San Francisco",
      },
      {
        type: "image",
        src: "/media/projects/rice-pic2.jpg",
        alt: "RICE!! cabinet on show at Wonderville in New York",
        width: 1125,
        height: 1500,
        caption: "Rice!! showcased at Wonderville, NYC",
      },
      {
        type: "image",
        src: "/media/projects/controller.jpg",
        alt: "The RICE!! controller made from a bowl and chopsticks",
        width: 1920,
        height: 1280,
        caption: "The chopstick and bowl controller",
      },
    ],
  },
  "sketch-booth": {
    hero: {
      type: "video",
      src: "/media/projects/sketchbooth.mp4",
      caption: "A video tutorial for Sketch Booth",
    },
    body: [
      {
        type: "p",
        text: "Sketch Booth is a photo chatroom application that seeks to capture the sense of 'null' associated with Noh, a classical Japanese dance-drama, —a feeling of emptiness that allows room for the audience's imagination. It juxtaposes this abstract concept with facial recognition technology, exploring its role in personal identity, space, and social interaction. Mirroring themes of normalization and anonymity, Sketch Booth also aims to prompt viewers to contemplate identity, space, and social interaction. Through this approach, it encourages reflection on one's place in a rapidly evolving technological landscape and the impact of technology on individuals and society.",
      },
      {
        type: "p",
        text: "Sketch Booth combines JavaScript, HTML/CSS, Node.js, and Socket.IO to enable users to take and share photos with real-time wiggle filters. Utilizing MediaPipe Face Landmarker for dynamic filter effects, the application allows users to capture and apply filters to their images, which are then stored and managed using a Nedb database. Socket.IO facilitates live communication, ensuring that photos and chat history are updated and displayed across all connected users. This integration of technologies creates an interactive and engaging photo-sharing experience.",
      },
      {
        type: "image",
        src: "/media/projects/sketch2.jpg",
        alt: "Sketch Booth at the NYU ITP/IMA Spring Show 2024, with sketches printing live",
        width: 1274,
        height: 803,
        caption:
          "Sketch Booth at the NYU ITP/IMA Spring Show 2024, featuring sketches printed live using a thermal printer.",
      },
    ],
  },
  dream: {
    hero: {
      type: "video",
      src: "/media/projects/journal.mp4",
      caption: "Flipping through the generated journal",
    },
    body: [
      {
        type: "p",
        text: "Dream as they are DREAMS is a generated journal entry, inspired by vivid and often anxious dreams that leave lingering emotions upon waking. The generated entries blend memories of familiar locations, imagined dialogues with dream characters, and nonsensical statements, reflecting the surreal and fragmented nature of dreams.",
      },
      {
        type: "p",
        text: "This project is coded using tracery.js to generate dynamic text based on predefined structures and patterns. To present the content in a book-like format, bindery.js is employed, allowing the journal entries to be displayed in a visually structured format.",
      },
    ],
  },
  unlock: {
    hero: {
      type: "video",
      src: "/media/projects/unlock.mp4",
      caption: "A clip for game play",
    },
    body: [
      {
        type: "p",
        text: "Unlock is a point-and-click puzzle game where you play as a rookie detective. Your task is to unlock a client's locker.",
      },
      {
        type: "p",
        text: "This game is built in Unity with a dialogue system in C#. The pixel art for each objects are created in Piskel, integrated into the game. Players interact using a mouse, a button, and a potentiometer on a Teensy4.0 board, controlling the locker’s combination.",
      },
      {
        type: "image",
        src: "/media/projects/unlock-search.png",
        alt: "Unlock gameplay while investigating the pixel art room",
        width: 1886,
        height: 1164,
        caption: "Game play - investigating",
      },
      {
        type: "image",
        src: "/media/projects/unlock-end.png",
        alt: "Unlock gameplay at the ending of the puzzle",
        width: 1815,
        height: 1151,
        caption: "Game play - ending",
      },
    ],
  },
  pancake: {
    hero: {
      type: "video",
      src: "/media/projects/pancake.mp4",
      caption: "Makin' Pancake!",
    },
    body: [
      {
        type: "p",
        text: "Make Your Own Pancake is a mobile-friendly web application that allows users to craft personalized pancake. Developed using HTML, CSS, and JavaScript, it offers an intuitive interface for selecting ingredients and toppings to create custom pancakes. Art assets were designed in Procreate.",
      },
    ],
  },
  "solo-pong": {
    hero: {
      type: "video",
      src: "/media/projects/solopong-vid.mp4",
      caption:
        "A time lapse video of this installation on a ping pong table, during NYU ITP/IMA winter show 2023.",
    },
    body: [
      {
        type: "p",
        text: "Solo Pong is a performance-based installation that redefines the traditional dynamics of a two-party table tennis event through programming, presenting a fully automated and predictable gameplay experience, which also stands as an exploration of the ironic convergence of technology and recreation.",
      },
      { type: "h", text: "Technical Breakdown" },
      {
        type: "video",
        src: "/media/projects/pong-prototype.mp4",
        caption: "Prototyping movements on a small scale",
      },
      {
        type: "p",
        text: "Solo Pong is powered by three Arduino Nano 33 IoT boards, integrating three stepper motors, three motor drivers, and two Time-of-Flight (ToF) sensors to automate the table tennis experience.",
      },
      {
        type: "p",
        text: "Three Arduino Nano 33 IoT Boards each control a specific part of the system: one for the left paddle, one for the right paddle, and one for the ball. Each Arduino processes input from the ToF sensors and controls the movement of the corresponding stepper motors.",
      },
      {
        type: "p",
        text: "Three Stepper Motors and Motor Drivers manage the motion of the left paddle, right paddle, and ball. The left paddle starts at the left end of its rail and moves toward the ball when the ToF sensor detects a distance of 440-450 mm, completing 4 steps to intercept the ball and then returning to its initial position. The right paddle follows a similar process. The ball itself oscillates between the paddles, making 14 steps counterclockwise and 14 steps clockwise.",
      },
      {
        type: "p",
        text: "Two ToF Sensors detect the ball’s position and trigger paddle movement. Positioned to monitor the proximity of the ball to each paddle, they signal the Arduino when the ball enters the 440-450 mm range, initiating the paddle's movement.",
      },
      { type: "h", text: "Interaction Design" },
      {
        type: "video",
        src: "/media/projects/prototype.mp4",
        caption:
          "A video demonstration of the interaction between the ping pong ball and two paddles, coded in p5.js",
      },
      {
        type: "p",
        text: "Solo Pong reimagines table tennis as an automated performance, where the dynamics of play are dictated entirely by technology.",
      },
      {
        type: "p",
        text: "In this installation, the ping pong ball moves along its predefined path without awareness of the paddles, while the paddles are acutely responsive to the ball’s position. This creates a unique interaction where the paddles anticipate the ball’s movements, leading to a seamless and engaging experience for spectators.",
      },
      {
        type: "p",
        text: "The p5.js prototype demo illustrates this relationship, showcasing the synchronized movements of the paddles as they react to the ball's trajectory. This installation invites viewers to reflect on the nature of interaction, emphasizing the contrast between the automation of gameplay and the unpredictability inherent in human participation.",
      },
    ],
  },
  "olivias-room": {
    hero: {
      type: "video",
      src: "/media/projects/olivia-room.mp4",
      caption: "A video tour of Olivia's Room.",
    },
    body: [
      {
        type: "p",
        text: "Olivia's Room is a digital isometric room that explores the intersection of social media personas and real-life connections through a 3D representation. Inspired by the shadow-based game \"Shadowmatic,\" this project visualizes a character named Olivia, who navigates the contrast between her social media presence and her desire for meaningful, real-world interactions. The scene features a chain and ribbon, symbolizing the dual nature of social media, with shadows dynamically cast onto the walls of Olivia’s room.",
      },
      {
        type: "p",
        text: "It is developed with Three.js, which includes a dynamically animated 3D ribbon and a chain, creating intricate shadows on the walls. The project uses advanced lighting to enhance realism and contrasts social media personas, while interactive elements reveal narratives related to Olivia’s character when hovering over objects.",
      },
    ],
  },
  "seeing-sound": {
    hero: {
      type: "video",
      src: "/media/projects/sound1.mp4",
      caption: "A clip from Étude Op. 10, No. 1 in C major by Chopin",
      sound: true,
    },
    body: [
      {
        type: "p",
        text: "Seeing Sound is a web application designed to visualize sound through graphic notation, inspired by John Cage's \"Aria\" and the aim of creating unique visual experiences for each piece of music, departing from traditional western notation.",
      },
      {
        type: "video",
        src: "/media/projects/sound2.mp4",
        caption:
          "A clip from Fanfare for the Common Man by Aaron Copland and John Ryan",
        sound: true,
      },
      {
        type: "p",
        text: "The audio visual implementation uses Fast Fourier Transform (FFT) and amplitude analysis to generate real-time visual feedback based on sound, coded in javascript. It initializes the canvas, sets up a dropzone for audio file uploads, and creates particles that react to the volume of the audio, with their size and movement dynamically adjusted. The FFT data is used to draw animated curves representing the frequency spectrum, with varying colors to enhance visual appeal. The project includes starting and pausing for the audio, integrating audio data seamlessly into interactive visual displays.",
      },
    ],
  },
};

export function getProjectStory(slug: string) {
  return projectStories[slug];
}
