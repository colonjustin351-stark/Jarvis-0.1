
/*
================================================
 J.A.R.V.I.S.
 Just A Rather Very Intelligent System
 Original AI Operating Core
 Version 1.0
================================================
*/

(function () {
  "use strict";

  // =============================================
  // 1. IDENTITY
  // =============================================

  const JARVIS = {
    name: "JARVIS",
    version: "1.0",
    purpose: "General-purpose artificial intelligence",
    architecture: "Modular hybrid AI",
    memoryMode: "Unified",
    status: "ONLINE"
  };

  const STORAGE = "JARVIS_MASTER_MEMORY";

  // =============================================
  // 2. UNIFIED MEMORY
  // =============================================

  function readMemory() {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE) ||
        '{"projects":[],"memories":[]}'
      );
    } catch {
      return { projects: [], memories: [] };
    }
  }

  function writeMemory(data) {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(data));
      return true;
    } catch (error) {
      return false;
    }
  }

  function remember(information, category = "general") {
    const data = readMemory();

    data.memories.push({
      id: Date.now(),
      information,
      category,
      date: new Date().toISOString()
    });

    return writeMemory(data);
  }

  function recall(category = null) {
    const memories = readMemory().memories;

    return category
      ? memories.filter(m => m.category === category)
      : memories;
  }

  // =============================================
  // 3. PROJECT MANAGEMENT
  // =============================================

  function createProject(name, description = "") {
    const data = readMemory();

    const project = {
      id: Date.now(),
      name,
      description,
      status: "active",
      notes: [],
      created: new Date().toISOString()
    };

    data.projects.push(project);
    writeMemory(data);

    return project;
  }

  function listProjects() {
    return readMemory().projects;
  }

  function findProject(id) {
    return readMemory().projects.find(
      p => String(p.id) === String(id)
    ) || null;
  }

  function addProjectNote(id, note) {
    const data = readMemory();
    const project = data.projects.find(
      p => String(p.id) === String(id)
    );

    if (!project) return false;

    project.notes.push({
      text: note,
      date: new Date().toISOString()
    });

    return writeMemory(data);
  }

  // =============================================
  // 4. INTENT RECOGNITION
  // =============================================

  function understand(message) {
    const text = message.toLowerCase().trim();

    if (/^(hello|hi|hey)\b/.test(text))
      return "greeting";

    if (text.includes("who are you"))
      return "identity";

    if (text.includes("system status"))
      return "status";

    if (text.includes("what do you remember"))
      return "memory";

    if (text.startsWith("remember "))
      return "remember";

    if (text.includes("list projects"))
      return "projects";

    if (text.startsWith("create project "))
      return "create-project";

    if (text.startsWith("plan "))
      return "planning";

    if (text.includes("help"))
      return "help";

    return "unknown";
  }

  // =============================================
  // 5. PLANNING ENGINE
  // =============================================

  function createPlan(objective) {
    return {
      objective,
      steps: [
        "Analyze the objective.",
        "Identify requirements and constraints.",
        "Gather relevant technical information.",
        "Develop a proposed design.",
        "Evaluate possible problems.",
        "Prepare a prototype or simulation.",
        "Test and review the result.",
        "Document the final design."
      ],
      status: "proposed"
    };
  }

  // =============================================
  // 6. ENGINEERING DEPARTMENT
  // =============================================

  function engineeringRequest(description) {
    return {
      department: "Engineering",
      request: description,
      outputRequirements: [
        "Design description",
        "Technical specifications",
        "Dimensions and units",
        "Materials list",
        "Component relationships",
        "Safety considerations",
        "Testing requirements"
      ],
      status: "awaiting engineering analysis"
    };
  }

  // =============================================
  // 7. BLUEPRINT DEPARTMENT
  // =============================================

  function createBlueprint(description, specifications = {}) {
    return {
      documentType: "Technical blueprint",
      title: description,
      specifications,
      drawingLayers: [
        "Main outline",
        "Dimensions",
        "Center lines",
        "Component details",
        "Annotations",
        "Title block"
      ],
      units: specifications.units || "mm",
      status: "blueprint specification created"
    };
  }

  // =============================================
  // 8. GRAPHING DEPARTMENT
  // =============================================

  function createGraph(points, options = {}) {
    if (!Array.isArray(points) || points.length < 2) {
      throw new Error("At least two coordinate points are required.");
    }

    for (const point of points) {
      if (
        !Array.isArray(point) ||
        point.length !== 2 ||
        !point.every(Number.isFinite)
      ) {
        throw new Error("Invalid graph coordinates.");
      }
    }

    const width = options.width || 800;
    const height = options.height || 500;
    const margin = 55;

    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;

    const x = value =>
      margin + ((value - minX) / rangeX) *
      (width - margin * 2);

    const y = value =>
      height - margin -
      ((value - minY) / rangeY) *
      (height - margin * 2);

    const grid = [];
    const divisions = 10;

    for (let i = 0; i <= divisions; i++) {
      const gx = margin + i *
        (width - margin * 2) / divisions;

      const gy = margin + i *
        (height - margin * 2) / divisions;

      grid.push(
        `<line x1="${gx}" y1="${margin}" x2="${gx}" y2="${height-margin}" stroke="#777" opacity=".25"/>`
      );

      grid.push(
        `<line x1="${margin}" y1="${gy}" x2="${width-margin}" y2="${gy}" stroke="#777" opacity=".25"/>`
      );
    }

    const plottedPoints = points.map(p =>
      `${x(p[0])},${y(p[1])}`
    ).join(" ");

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           width="${width}" height="${height}"
           viewBox="0 0 ${width} ${height}">
        <rect width="100%" height="100%" fill="white"/>
        ${grid.join("")}
        <polyline points="${plottedPoints}"
          fill="none" stroke="#1769aa"
          stroke-width="3"/>
        ${points.map(p =>
          `<circle cx="${x(p[0])}" cy="${y(p[1])}"
           r="5" fill="#d33"/>`
        ).join("")}
        <text x="${width/2}" y="25"
          text-anchor="middle" font-size="18">
          ${escapeXML(options.title || "JARVIS Graph")}
        </text>
      </svg>
    `;

    return svg;
  }

  function escapeXML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;"
    })[char]);
  }

  // =============================================
  // 9. PROGRAMMING DEPARTMENT
  // =============================================

  function programmingRequest(description) {
    return {
      department: "Programming",
      objective: description,
      workflow: [
        "Identify programming language.",
        "Define requirements.",
        "Design software architecture.",
        "Write source code.",
        "Review for errors.",
        "Test in a controlled environment.",
        "Document the software."
      ],
      status: "awaiting implementation"
    };
  }

  // =============================================
  // 10. RESEARCH DEPARTMENT
  // =============================================

  function researchRequest(topic) {
    return {
      department: "Research",
      topic,
      requirements: [
        "Find relevant sources",
        "Compare information",
        "Check reliability",
        "Summarize findings",
        "Record references"
      ],
      status: "awaiting research tools"
    };
  }

  // =============================================
  // 11. TOOL REGISTRY
  // =============================================

  const tools = {};

  function registerTool(name, description, execute) {
    if (typeof execute !== "function") {
      throw new Error("Tool must have an executable function.");
    }

    tools[name] = { description, execute };
  }

  function runTool(name, ...args) {
    if (!tools[name]) {
      throw new Error("Unknown tool: " + name);
    }

    return tools[name].execute(...args);
  }

  registerTool(
    "graph",
    "Generate an SVG graph from coordinates",
    createGraph
  );

  registerTool(
    "blueprint",
    "Create a blueprint specification",
    createBlueprint
  );

  registerTool(
    "engineering",
    "Prepare an engineering request",
    engineeringRequest
  );

  registerTool(
    "programming",
    "Prepare a programming request",
    programmingRequest
  );

  registerTool(
    "research",
    "Prepare a research request",
    researchRequest
  );

  // =============================================
  // 12. CENTRAL RESPONSE ENGINE
  // =============================================

  function chat(message) {
    if (typeof message !== "string" || !message.trim()) {
      return "Please provide an instruction.";
    }

    const intent = understand(message);
    const clean = message.trim();

    switch (intent) {
      case "greeting":
        return "JARVIS systems online. How may I assist?";

      case "identity":
        return JARVIS.name +
          " version " + JARVIS.version +
          ". General-purpose artificial intelligence system.";

      case "status":
        return {
          system: JARVIS.status,
          projects: listProjects().length,
          memories: recall().length,
          departments: Object.keys(tools),
          languageModel: "Not yet connected"
        };

      case "memory":
        return recall();

      case "remember":
        return remember(clean.replace(/^remember\s+/i, ""))
          ? "Information stored."
          : "Memory storage failed.";

      case "projects":
        return listProjects();

      case "create-project":
        return createProject(
          clean.replace(/^create project\s+/i, "")
        );

      case "planning":
        return createPlan(
          clean.replace(/^plan\s+/i, "")
        );

      case "help":
        return [
          "JARVIS AVAILABLE COMMANDS",
          "Hello",
          "Who are you?",
          "System status",
          "Remember [information]",
          "What do you remember?",
          "Create project [name]",
          "List projects",
          "Plan [objective]"
        ].join("\n");

      default:
        return {
          received: clean,
          status: "awaiting language model",
          message:
            "I understand that you have submitted a request. " +
            "My advanced language intelligence has not yet " +
            "been connected."
        };
    }
  }

  // =============================================
  // 13. PUBLIC JARVIS INTERFACE
  // =============================================

  window.JARVIS = Object.freeze({
    identity: JARVIS,
    chat,
    remember,
    recall,
    createProject,
    listProjects,
    findProject,
    addProjectNote,
    createPlan,
    createGraph,
    createBlueprint,
    engineeringRequest,
    programmingRequest,
    researchRequest,
    registerTool,
    runTool,

    status() {
      return {
        name: JARVIS.name,
        version: JARVIS.version,
        online: true,
        memory: recall().length,
        projects: listProjects().length,
        tools: Object.keys(tools),
        languageModelConnected: false
      };
    }
  });

  console.log("JARVIS CORE INITIALIZED.");
  console.log("Available interface:", window.JARVIS);

})();
