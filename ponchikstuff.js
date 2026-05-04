// PonchikStuff.js - My Sandboxels Mod

elements.left_plane = {
    color: "#c0c0c0",
    behavior: [
        "M1%3 AND EX:7>fire,fire,fire,metal_scrap|XX|XX",
        "M1 AND EX:7>fire,fire,fire,metal_scrap|XX|XX",
        "M1%3 AND EX:7>fire,fire,fire,metal_scrap|XX|CR:smoke%10"
    ],
    category: "machines",
    state: "solid",
    desc: "Plen logic! Moves left and crashes on impact."
};

elements.right_plane = {
    color: "#c0c0c0",
    behavior: [
        "XX|XX|M2%3 AND EX:7>fire,fire,fire,metal_scrap",
        "XX|XX|M2 AND EX:7>fire,fire,fire,metal_scrap",
        "CR:smoke%10|XX|M2%3 AND EX:7>fire,fire,fire,metal_scrap"
    ],
    category: "machines",
    state: "solid",
    desc: "Plen logic! Moves right and crashes on impact."
};
